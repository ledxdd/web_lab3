package org.example;

import java.math.BigDecimal;

public final class AreaChecker {
    public static boolean contains(Validator.Point point) {
        BigDecimal x = point.x();
        BigDecimal y = point.y();
        BigDecimal r = point.r();
        
        BigDecimal half = r.divide(BigDecimal.valueOf(2));

        boolean rectangle = x.signum() >= 0 && x.compareTo(half) <= 0
                && y.signum() >= 0 && y.compareTo(r) <= 0;

        boolean triangle = x.signum() <= 0 && y.signum() <= 0
                && x.add(y).compareTo(r.negate()) >= 0;

        boolean circle = x.signum() >= 0 && y.signum() <= 0
                && x.multiply(x).add(y.multiply(y)).compareTo(half.multiply(half)) <= 0;

        return rectangle || triangle || circle;
    }
}
