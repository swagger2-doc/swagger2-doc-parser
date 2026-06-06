"""swagger2-doc Python Flask Backend Server - Controller/Service/Dao 三层架构"""
import os
from dotenv import load_dotenv
from flask import Flask
from flasgger import Swagger

load_dotenv()

app = Flask(__name__)

# 注册 Blueprint（必须在 Swagger 初始化之前注册，flasgger 才能扫描到路由）
from controllers.user_controller import bp as user_bp
from controllers.role_controller import bp as role_bp
from controllers.dept_controller import bp as dept_bp
from controllers.menu_controller import bp as menu_bp
from controllers.post_controller import bp as post_bp

app.register_blueprint(user_bp)
app.register_blueprint(role_bp)
app.register_blueprint(dept_bp)
app.register_blueprint(menu_bp)
app.register_blueprint(post_bp)

# Swagger configuration（必须在路由注册之后初始化，否则 paths 为空）
app.config['SWAGGER'] = {
    'title': 'swagger2-doc Flask Example',
    'description': 'Python Flask 后端示例 - 自动生成 CRUD API 接口',
    'version': '1.0.0',
    'uiversion': 3,
    'specs': [{
        'endpoint': 'openapi',
        'route': '/api/v1/api-docs.json',
        'rule_filter': lambda rule: True,
        'model_filter': lambda tag: True,
    }],
    'static_url_path': '/flasgger_static',
}
swagger = Swagger(app)

@app.route('/swagger-ui')
def swagger_ui():
    return '''<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>swagger2-doc Flask Example - Swagger UI</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js" crossorigin></script>
  <script>
    SwaggerUIBundle({
      url: "/api/v1/api-docs.json",
      dom_id: "#swagger-ui",
      presets: [SwaggerUIBundle.presets.apis],
      layout: "BaseLayout",
    });
  </script>
</body>
</html>'''


@app.route('/redoc')
def redoc():
    return '''<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>swagger2-doc Flask Example - ReDoc</title>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,700|Roboto+Mono">
  <style>body { margin: 0; padding: 0; }</style>
</head>
<body>
  <div id="redoc-container"></div>
  <script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
  <script>
    Redoc.init("/api/v1/api-docs.json", {}, document.getElementById("redoc-container"));
  </script>
</body>
</html>'''


if __name__ == '__main__':
    print("Flask API Server running on http://0.0.0.0:8080")
    print("Swagger UI: http://0.0.0.0:8080/swagger-ui")
    print("ReDoc: http://0.0.0.0:8080/redoc")
    print("OpenAPI JSON: http://0.0.0.0:8080/api/v1/api-docs.json")
    app.run(host='0.0.0.0', port=8080, debug=True)
