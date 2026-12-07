<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<jsp:useBean id="history" class="org.example.ResultsBean" scope="session" />
<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Проверка точки — вариант 688741</title>
        <link rel="stylesheet" href="${pageContext.request.contextPath}/assets/style.css?v=20261207-grid">
        <script src="${pageContext.request.contextPath}/assets/app.js?v=20261207-grid" defer></script>
    </head>

    <body>
        <header>
            <div class="student-info">
                <h1>Лабораторная работа 3</h1>
                <p>Козлов Владислав Петрович</p>
                <p>Группа Р3207</p>
                <p>Вариант 688741</p>
            </div>
        </header>

        <main class="container">
            <div class="workspace">
                <section class="panel">
                    <h2>Проверка точки:</h2>
                    <form id="point-form" method="post" action="${pageContext.request.contextPath}/controller">
                        <input type="hidden" name="source" value="form">

                        <fieldset>
                            <legend>Координата X — выберите одно или несколько значений</legend>
                            <div class="checkboxes">
                                <% for (int x = -5; x <= 3; x++) { %>
                                    <label>
                                        <input type="checkbox" name="x" value="<%= x %>">
                                        <span><%= x %></span>
                                    </label>
                                <% } %>
                            </div>
                        </fieldset>

                        <label class="field" for="y-value">
                            Координата Y
                            <span>−3 &lt; Y &lt; 3</span>
                            <input id="y-value" name="y" type="text" inputmode="decimal" maxlength="64" placeholder="Например, −1,5" required>
                        </label>

                        <label class="field" for="r-value">
                            Радиус R
                            <span>2 &lt; R &lt; 5</span>
                            <input id="r-value" name="r" type="text" inputmode="decimal" maxlength="64" placeholder="Например, 3" required>
                        </label>

                        <button type="submit">Проверить</button>
                    </form>
                    <p id="form-message" class="message" role="status" aria-live="polite"></p>
                </section>

                <section class="panel">
                    <h2>Координатная область:</h2>
                    <canvas id="area-canvas" width="480" height="480" aria-label="Координатная плоскость с фиксированным масштабом, числовыми осями и наложением областей для разных радиусов">Для проверки точки на графике включите JavaScript. Можно использовать форму.</canvas>
                    <div id="radius-legend" class="radius-legend" aria-label="Радиусы областей"></div>
                </section>
            </div>

            <section class="panel history-panel">
                <div class="section-heading">
                    <h2>История проверок:</h2>
                    <form method="post" action="${pageContext.request.contextPath}/controller">
                        <input type="hidden" name="action" value="clear">
                        <button class="secondary" type="submit">Очистить историю</button>
                    </form>
                </div>

                <div class="table-scroll">
                    <table id="results-table">
                        <thead>
                            <tr>
                                <th>X</th>
                                <th>Y</th>
                                <th>R</th>
                                <th>Результат</th>
                                <th>Время (UTC)</th>
                                <th>Проверка, мс</th>
                            </tr>
                        </thead>
                        <tbody>
                            <%
                                List<CheckResult> rows = new java.util.ArrayList<>(history.getResults());
                                java.util.Collections.reverse(rows);
                            %>
                            <%@ include file="rows.jspf" %>
                        </tbody>
                    </table>
                </div>
                <p id="empty-history" <%= rows.isEmpty() ? "" : "hidden" %>>Проверок пока нет.</p>
            </section>
        </main>
    </body>
</html>
