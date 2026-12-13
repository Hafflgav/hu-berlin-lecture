package io.miragon.workshop.traffic;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;

/** One generated trip request. Everything about it follows from the seed and its number. */
record Trip(int number, String employee, String department, String destination, String airline,
            String travelClass, int nights, int estimatedCosts) {

    static final String FLAKY_AIRLINE = "Tinwing Air";

    private static final List<String> NAMES = List.of(
            "Alex", "Sam", "Robin", "Kim", "Charlie", "Jo", "Mika", "Toni", "Luca", "Noah",
            "Mia", "Lena", "Emil", "Ida", "Ben", "Nora", "Finn", "Ava", "Jonas", "Sofia");

    static Trip random(int number, long seed) {
        Random r = Rng.of(seed, number, 1);
        String destination = pick(r, Destination.WEIGHTS);
        String travelClass = r.nextDouble() < 0.22 ? "Business" : "Economy";
        int nights = pick(r, Map.of(1, 15, 2, 30, 3, 25, 4, 15, 5, 10, 6, 3, 7, 2));
        Destination d = Destination.of(destination);
        double flight = d.flight() * ("Business".equals(travelClass) ? 2.6 : 1.0);
        double costs = (flight + nights * d.hotelPerNight()) * (0.9 + 0.2 * r.nextDouble());
        return new Trip(
                number,
                NAMES.get(r.nextInt(NAMES.size())) + " " + (char) ('A' + r.nextInt(26)) + ".",
                pick(r, Map.of("Engineering", 35, "Sales", 30, "Marketing", 15, "Finance", 10, "People", 10)),
                destination,
                r.nextDouble() < 0.35 ? FLAKY_AIRLINE : "Driftwood Air",
                travelClass,
                nights,
                (int) Math.round(costs / 10) * 10);
    }

    Map<String, Object> variables(Settings settings) {
        Map<String, Object> v = new LinkedHashMap<>();
        v.put(settings.var("tripNumber"), number);
        v.put(settings.var("employee"), employee);
        v.put(settings.var("department"), department);
        v.put(settings.var("destination"), destination);
        v.put(settings.var("airline"), airline);
        v.put(settings.var("travelClass"), travelClass);
        v.put(settings.var("nights"), nights);
        v.put(settings.var("estimatedCosts"), estimatedCosts);
        return v;
    }

    private static <T> T pick(Random r, Map<T, Integer> weights) {
        int total = weights.values().stream().mapToInt(Integer::intValue).sum();
        int x = r.nextInt(total);
        // iterate in a stable order, so the same seed always gives the same trips
        for (Map.Entry<T, Integer> e : weights.entrySet().stream()
                .sorted(Map.Entry.comparingByKey((a, b) -> a.toString().compareTo(b.toString()))).toList()) {
            x -= e.getValue();
            if (x < 0) {
                return e.getKey();
            }
        }
        throw new IllegalStateException("unreachable");
    }

    /** Price level per city: flight in economy and one hotel night, in euros. */
    record Destination(String city, int flight, int hotelPerNight) {

        static final Map<String, Integer> WEIGHTS = Map.ofEntries(
                Map.entry("Paris", 16), Map.entry("London", 12), Map.entry("Vienna", 11),
                Map.entry("Amsterdam", 10), Map.entry("Munich", 9), Map.entry("Copenhagen", 8),
                Map.entry("Zurich", 8), Map.entry("Madrid", 7), Map.entry("Barcelona", 6),
                Map.entry("Lisbon", 5), Map.entry("Prague", 4), Map.entry("Hamburg", 4));

        private static final List<Destination> ALL = List.of(
                new Destination("Paris", 220, 210), new Destination("London", 260, 240),
                new Destination("Vienna", 180, 150), new Destination("Amsterdam", 200, 190),
                new Destination("Munich", 160, 170), new Destination("Copenhagen", 230, 200),
                new Destination("Zurich", 280, 260), new Destination("Madrid", 240, 140),
                new Destination("Barcelona", 230, 150), new Destination("Lisbon", 270, 130),
                new Destination("Prague", 170, 110), new Destination("Hamburg", 140, 150));

        static Destination of(String city) {
            return ALL.stream().filter(d -> d.city().equals(city)).findFirst().orElseThrow();
        }
    }
}
