from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

from .user import User
from .service import Service
from .order import Order
from .contact import Contact
