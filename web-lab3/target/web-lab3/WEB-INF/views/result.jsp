<%@ page contentType="text/html;charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Результат проверки</title>
        <link rel="stylesheet" href="${pageContext.request.contextPath}/assets/style.css?v=20261207-axes">
        <script src="${pageContext.request.contextPath}/assets/result.js" defer></script>
    </head>

    <body>

        <main class="container">
            <section class="panel result-panel">
                <h1>Результат проверки</h1>
                <% if (request.getAttribute("error") != null) { %>
                    <p id="server-error" class="message error"><%= request.getAttribute("error") %></p>
                <% } else { %>
    
                <div class="table-scroll">
                        <table id="check-results">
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
                                <% List<CheckResult> rows = (List<CheckResult>) request.getAttribute("results"); %>
                                <%@ include file="rows.jspf" %>
                            </tbody>
                        </table>
                    </div>
                <% } %>

                <form id="return-form" method="post" action="${pageContext.request.contextPath}/controller">
                    <p>
                        <a id="return-link" href="${pageContext.request.contextPath}/controller">Вернуться к форме</a>
                    </p>
                    <noscript>
                        <button type="submit">Новая проверка (POST)</button>
                    </noscript>
                </form>
            </section>
        </main>
    </body>
</html>
