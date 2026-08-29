package backend.service;

import backend.repository.MetroRepository;
import java.util.List;
import java.util.Map;

public class MetroService {
    private final MetroRepository repository;

    public MetroService(MetroRepository repository) {
        this.repository = repository;
    }

    public List<String> getStations() {
        return repository.getStations();
    }

    public Map<String, Object> findRoute(String source, String destination, String preference) {
        return repository.findRoute(source, destination, preference);
    }

    public Map<String, Object> calculateFare(String source, String destination, String passengerType) {
        return repository.calculateFare(source, destination, passengerType);
    }

    public Map<String, Object> getNetwork() {
        return repository.getNetwork();
    }

    public Map<String, Object> getStationDetails(String stationName) {
        return repository.getStationDetails(stationName);
    }
}
