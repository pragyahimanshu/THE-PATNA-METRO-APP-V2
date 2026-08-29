package backend.repository;

import java.util.List;
import java.util.Map;

public interface MetroRepository {
    List<String> getStations();
    Map<String, Object> findRoute(String source, String destination, String preference);
    Map<String, Object> calculateFare(String source, String destination, String passengerType);
    Map<String, Object> getNetwork();
    Map<String, Object> getStationDetails(String stationName);
}
