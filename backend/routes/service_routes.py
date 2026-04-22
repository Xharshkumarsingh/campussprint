from flask import Blueprint, jsonify
from models import Service

service_bp = Blueprint('service', __name__)

@service_bp.route('/', methods=['GET'])
def get_services():
    services = Service.query.all()
    return jsonify([service.to_dict() for service in services]), 200
