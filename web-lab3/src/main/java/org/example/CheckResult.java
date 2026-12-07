package org.example;

import java.io.Serializable;
import java.math.BigDecimal;

public final class CheckResult implements Serializable {
    private final Validator.Point point;
    private final boolean hit;
    private final String time;
    private final long elapsedNanos;

    public CheckResult(Validator.Point point, boolean hit, String time, long elapsedNanos) {
        this.point = point;
        this.hit = hit;
        this.time = time;
        this.elapsedNanos = elapsedNanos;
    }

    public BigDecimal getX() {
        return point.x();
    }

    public BigDecimal getY() {
        return point.y();
    }

    public BigDecimal getR() {
        return point.r();
    }

    public boolean isHit() {
        return hit;
    }

    public String getTime() {
        return time;
    }

    public BigDecimal getElapsedMillis() {
        return BigDecimal.valueOf(elapsedNanos, 6);
    }
}
