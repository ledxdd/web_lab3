package org.example;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

public final class ResultsBean implements Serializable {
    private final List<CheckResult> results = new ArrayList<>();

    public ResultsBean() {
    }

    public synchronized List<CheckResult> getResults() {
        return List.copyOf(results);
    }

    public synchronized void addAll(List<CheckResult> entries) {
        results.addAll(entries);
    }

    public synchronized void clear() {
        results.clear();
    }
}
