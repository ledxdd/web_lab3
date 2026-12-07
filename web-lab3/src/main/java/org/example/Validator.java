package org.example;

import java.io.Serializable;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

public final class Validator {
    public record Point(BigDecimal x, BigDecimal y, BigDecimal r) implements Serializable {
    }

    public static List<Point> validate(Map<String, String[]> values) {
        String source = single(values, "source", false);

        if (source != null && !source.equals("graph") && !source.equals("form")) {
            throw new IllegalArgumentException("Неизвестный источник запроса.");
        }

        boolean graph = "graph".equals(source);
        BigDecimal y = decimal(single(values, "y", true));
        BigDecimal r = decimal(single(values, "r", true));

        if (r.compareTo(BigDecimal.valueOf(2)) <= 0 || r.compareTo(BigDecimal.valueOf(5)) >= 0) {
            throw new IllegalArgumentException("R должен быть строго больше 2 и меньше 5");
        }

        if (!graph && (y.compareTo(BigDecimal.valueOf(-3)) <= 0 || y.compareTo(BigDecimal.valueOf(3)) >= 0)) {
            throw new IllegalArgumentException("Y должен быть строго больше −3 и меньше 3");
        }

        String[] xs = values.get("x");

        if (xs == null || xs.length == 0 || xs.length > (graph ? 1 : 9)) {
            throw new IllegalArgumentException("Выберите хотя бы одно значение X (не более девяти)");
        }

        List<Point> points = new ArrayList<>();

        for (String value : xs) {
            BigDecimal x = decimal(value);

            if (!graph && (x.stripTrailingZeros().scale() > 0 || x.compareTo(BigDecimal.valueOf(-5)) < 0
                    || x.compareTo(BigDecimal.valueOf(3)) > 0)) {
                throw new IllegalArgumentException("X должен быть целым числом от −5 до 3");
            }

            if (graph && (x.abs().compareTo(r.multiply(BigDecimal.valueOf(1.5))) > 0
                    || y.abs().compareTo(r.multiply(BigDecimal.valueOf(1.5))) > 0)) {
                throw new IllegalArgumentException("Точка находится за пределами графика");
            }

            Point point = new Point(x, y, r);

            if (!points.contains(point)) {
                points.add(point);
            }
        }

        return points;
    }

    private static String single(Map<String, String[]> values, String name, boolean required) {
        String[] items = values.get(name);

        if (items == null && !required) {
            return null;
        }

        if (items == null || items.length != 1) {
            throw new IllegalArgumentException("Укажите ровно одно значение " + name);
        }

        return items[0];
    }

    private static BigDecimal decimal(String value) {
        String text = value == null ? "" : value.trim().replace(',', '.');

        if (text.length() > 64 || !text.matches("-?(?:[0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)")) {
            throw new IllegalArgumentException("Введите число короче");
        }

        return new BigDecimal(text);
    }
}
