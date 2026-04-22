from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from models import db
from routes.auth_routes import auth_bp
from routes.service_routes import service_bp
from routes.order_routes import order_bp
from routes.admin_routes import admin_bp
from routes.contact_routes import contact_bp
from config import Config

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    CORS(app, supports_credentials=True)
    db.init_app(app)
    JWTManager(app)

    # Register blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(service_bp, url_prefix='/api/services')
    app.register_blueprint(order_bp, url_prefix='/api/orders')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(contact_bp, url_prefix='/api/contact')

    return app

if __name__ == '__main__':
    app = create_app()
    with app.app_context():
        # This creates tables if they don't exist
        db.create_all()
    app.run(debug=True, port=5000)
