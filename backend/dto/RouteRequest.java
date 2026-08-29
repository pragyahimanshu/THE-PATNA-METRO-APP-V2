package backend.dto;

public class RouteRequest {
    private String source;
    private String destination;
    private String preference;
    private String passengerType;
    private int passengers;

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getPreference() { return preference == null ? "shortest" : preference; }
    public void setPreference(String preference) { this.preference = preference; }

    public String getPassengerType() { return passengerType == null ? "regular" : passengerType; }
    public void setPassengerType(String passengerType) { this.passengerType = passengerType; }

    public int getPassengers() { return passengers <= 0 ? 1 : passengers; }
    public void setPassengers(int passengers) { this.passengers = passengers; }
}
