package backend.dto;

import java.util.List;
import java.util.Map;

public class RouteResponse {
    private final String source;
    private final String destination;
    private final List<String> path;
    private final double distance;
    private final double time;
    private final double fare;
    private final List<String> lines;
    private final int interchanges;
    private final Map<String, Object> metadata;

    public RouteResponse(String source, String destination, List<String> path, double distance, double time,
            double fare, List<String> lines, int interchanges, Map<String, Object> metadata) {
        this.source = source;
        this.destination = destination;
        this.path = path;
        this.distance = distance;
        this.time = time;
        this.fare = fare;
        this.lines = lines;
        this.interchanges = interchanges;
        this.metadata = metadata;
    }

    public String getSource() { return source; }
    public String getDestination() { return destination; }
    public List<String> getPath() { return path; }
    public double getDistance() { return distance; }
    public double getTime() { return time; }
    public double getFare() { return fare; }
    public List<String> getLines() { return lines; }
    public int getInterchanges() { return interchanges; }
    public Map<String, Object> getMetadata() { return metadata; }
}
