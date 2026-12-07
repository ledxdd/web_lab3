package org.example;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;

public final class ControllerServlet extends HttpServlet {
    private void prepare(HttpServletRequest request, HttpServletResponse response) throws IOException {
        request.setCharacterEncoding("UTF-8");
        response.setContentType("text/html;charset=UTF-8");
        response.setHeader("Cache-Control", "no-store");

        HttpSession session = request.getSession();

        synchronized (session) {
            if (session.getAttribute("history") == null) {
                session.setAttribute("history", new ResultsBean());
            }
        }
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        prepare(request, response);

        if (!request.getParameterMap().isEmpty()) {
            response.setHeader("Allow", "POST");
            response.sendError(405, "Передавайте параметры методом POST.");
            return;
        }

        request.getRequestDispatcher("/WEB-INF/views/form.jsp").forward(request, response);
    }

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
        prepare(request, response);

        if (request.getParameterMap().containsKey("x") || request.getParameterMap().containsKey("y")
                || request.getParameterMap().containsKey("r")) {
            getServletContext().getNamedDispatcher("AreaCheckServlet").forward(request, response);
        } else {
            if ("clear".equals(request.getParameter("action"))) {
                ((ResultsBean) request.getSession().getAttribute("history")).clear();
            }

            request.getRequestDispatcher("/WEB-INF/views/form.jsp").forward(request, response);
        }
    }
}
