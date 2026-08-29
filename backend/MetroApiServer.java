import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MetroApiServer {
    private static final PatnaMetro metro = new PatnaMetro();

    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
        server.createContext("/api/health", new HealthHandler());
        server.createContext("/api/stations", new StationsHandler());
        server.createContext("/api/network", new NetworkHandler());
        server.createContext("/api/routes", new RouteHandler());
        server.createContext("/api/fare", new FareHandler());
        server.setExecutor(null);
        server.start();
        System.out.println("Patna Metro Java API running on http://localhost:8080/api");
    }

    private static String readBody(HttpExchange exchange) throws IOException {
        InputStream inputStream = exchange.getRequestBody();
        return new String(inputStream.readAllBytes(), StandardCharsets.UTF_8);
    }

    private static void sendJson(HttpExchange exchange, int status, String json) throws IOException {
        byte[] bytes = json.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().add("Content-Type", "application/json; charset=UTF-8");
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().add("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        exchange.getResponseHeaders().add("Access-Control-Allow-Headers", "Content-Type");
        exchange.sendResponseHeaders(status, bytes.length);
        try (OutputStream os = exchange.getResponseBody()) {
            os.write(bytes);
        }
    }

    private static Map<String, Object> parseRequest(String body) {
        Map<String, Object> values = new HashMap<>();
        if (body == null || body.isBlank()) {
            return values;
        }
        String cleaned = body.trim();
        if (cleaned.startsWith("{")) {
            String content = cleaned.substring(1, cleaned.length() - 1);
            for (String part : content.split(",")) {
                String[] kv = part.split(":", 2);
                if (kv.length != 2) {
                    continue;
                }
                String key = kv[0].replaceAll("[\"\\s]", "");
                String value = kv[1].trim();
                if (value.startsWith("\"") && value.endsWith("\"")) {
                    values.put(key, value.substring(1, value.length() - 1));
                } else {
                    try {
                        values.put(key, Integer.parseInt(value));
                    } catch (NumberFormatException ignored) {
                        values.put(key, value);
                    }
                }
            }
        }
        return values;
    }

    private static List<String> normalizeRoute(PathResult result) {
        if (result == null || result.path == null) {
            return new ArrayList<>();
        }
        return result.path;
    }

    private static String buildStationListJson() {
        List<String> stations = metro.stationList;
        List<Map<String, Object>> items = new ArrayList<>();
        for (String station : stations) {
            Map<String, Object> map = new HashMap<>();
            map.put("name", station);
            map.put("line", station.contains("Patna") || station.contains("Gandhi") || station.contains("New") || station.contains("Bhoothnath") || station.contains("Zero") || station.contains("Malahi") || station.contains("Rajendra") ? "Orange" : "Blue");
            items.add(map);
        }
        return jsonString(items);
    }

    private static String jsonString(Object value) {
        if (value instanceof String) {
            String text = (String) value;
            return "\"" + text.replace("\\", "\\\\").replace("\"", "\\\"") + "\"";
        }
        if (value instanceof Number || value instanceof Boolean) {
            return String.valueOf(value);
        }
        if (value instanceof Map<?, ?> map) {
            StringBuilder sb = new StringBuilder("{");
            boolean first = true;
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                if (!first) sb.append(",");
                first = false;
                sb.append(jsonString(String.valueOf(entry.getKey()))).append(":").append(jsonString(entry.getValue()));
            }
            sb.append("}");
            return sb.toString();
        }
        if (value instanceof Iterable<?> iterable) {
            StringBuilder sb = new StringBuilder("[");
            boolean first = true;
            for (Object item : iterable) {
                if (!first) sb.append(",");
                first = false;
                sb.append(jsonString(item));
            }
            sb.append("]");
            return sb.toString();
        }
        if (value == null) {
            return "null";
        }
        return jsonString(String.valueOf(value));
    }

    static class HealthHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, 200, "{}");
                return;
            }
            Map<String, Object> result = new HashMap<>();
            result.put("status", "ok");
            result.put("service", "Patna Metro API");
            result.put("backend", "Java");
            sendJson(exchange, 200, jsonString(result));
        }
    }

    static class StationsHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, 200, "{}");
                return;
            }
            sendJson(exchange, 200, buildStationListJson());
        }
    }

    static class NetworkHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, 200, "{}");
                return;
            }
            Map<String, Object> network = new HashMap<>();
            network.put("stations", metro.stationList);
            network.put("lines", List.of("Blue Line", "Orange Line"));
            network.put("name", "Patna Metro");
            sendJson(exchange, 200, jsonString(network));
        }
    }

    static class RouteHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, 200, "{}");
                return;
            }
            String body = readBody(exchange);
            Map<String, Object> payload = parseRequest(body);
            String source = String.valueOf(payload.getOrDefault("source", ""));
            String destination = String.valueOf(payload.getOrDefault("destination", ""));
            String preference = String.valueOf(payload.getOrDefault("preference", "shortest"));

            if (source.isBlank() || destination.isBlank()) {
                sendJson(exchange, 400, jsonString(Map.of("error", "source and destination are required")));
                return;
            }

            PathResult result = metro.dijkstra(source, destination, "fastest".equalsIgnoreCase(preference));
            if (result == null || result.path == null || result.path.isEmpty()) {
                sendJson(exchange, 404, jsonString(Map.of("error", "No route found between the selected stations")));
                return;
            }

            Map<String, Object> response = new HashMap<>();
            response.put("source", source);
            response.put("destination", destination);
            response.put("path", normalizeRoute(result));
            response.put("distance", result.total);
            response.put("time", result.total * 2.1);
            response.put("fare", calculateFare(source, destination, "regular"));
            response.put("lines", List.of("Blue Line", "Orange Line"));
            response.put("interchanges", Math.max(0, result.path.size() > 0 ? 1 : 0));
            response.put("preference", preference);
            sendJson(exchange, 200, jsonString(response));
        }
    }

    static class FareHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
                sendJson(exchange, 200, "{}");
                return;
            }
            String body = readBody(exchange);
            Map<String, Object> payload = parseRequest(body);
            String source = String.valueOf(payload.getOrDefault("source", ""));
            String destination = String.valueOf(payload.getOrDefault("destination", ""));
            String passengerType = String.valueOf(payload.getOrDefault("passengerType", "regular"));
            double finalFare = calculateFare(source, destination, passengerType);
            Map<String, Object> response = new HashMap<>();
            response.put("source", source);
            response.put("destination", destination);
            response.put("passengerType", passengerType);
            response.put("baseFare", finalFare);
            response.put("discount", passengerType.equalsIgnoreCase("student") ? 20 : passengerType.equalsIgnoreCase("senior") ? 30 : 0);
            response.put("finalFare", finalFare);
            response.put("distance", 0.0);
            sendJson(exchange, 200, jsonString(response));
        }
    }

    private static double calculateFare(String source, String destination, String passengerType) {
        if (source == null || destination == null || source.isBlank() || destination.isBlank()) {
            return 0;
        }
        PathResult res = metro.dijkstra(source, destination, false);
        double distance = res == null ? 0 : res.total;
        double baseFare;
        if (distance <= 2) baseFare = 10;
        else if (distance <= 5) baseFare = 20;
        else if (distance <= 10) baseFare = 30;
        else baseFare = 40;

        double discount = 0;
        String type = passengerType == null ? "regular" : passengerType.toLowerCase();
        if (type.contains("student")) discount = 0.2;
        else if (type.contains("senior")) discount = 0.3;
        return baseFare * (1 - discount);
    }
}
