package org.example;

import jakarta.servlet.DispatcherType;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

public final class AreaCheckServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        if (request.getDispatcherType() != DispatcherType.FORWARD) {
            response.sendError(404);
            return;
        }

        try {
            List<Validator.Point> points = Validator.validate(request.getParameterMap());
            List<CheckResult> results = new ArrayList<>();

            for (Validator.Point point : points) {
                long start = System.nanoTime();
                boolean hit = AreaChecker.contains(point);
                results.add(new CheckResult(point, hit, Instant.now().toString(), System.nanoTime() - start));
            }

            ((ResultsBean) request.getSession().getAttribute("history")).addAll(results);
            request.setAttribute("results", results);
        } catch (IllegalArgumentException exception) {
            response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            request.setAttribute("error", exception.getMessage());
        }

        request.getRequestDispatcher("/WEB-INF/views/result.jsp").forward(request, response);
    }
}
