from app import create_app
from models import db, Service, User
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    db.create_all()

    # Create admin user
    if not User.query.filter_by(email='admin@campussprint.com').first():
        admin = User(
            full_name='Campus Admin',
            email='admin@campussprint.com',
            password_hash=generate_password_hash('admin123'),
            role='admin'
        )
        db.session.add(admin)

    # Check if services exist
    if Service.query.count() == 0:
        services = [
            Service(
                title='Resume & LinkedIn Review',
                description='Expert review of your resume and LinkedIn profile to land top internships.',
                price=29.99,
                icon='file-text',
                features=['ATS Optimization', 'Keyword Strategy', 'Formatting Fixes']
            ),
            Service(
                title='Startup Pitch Deck',
                description='Professional pitch deck template and structural feedback for your college startup.',
                price=49.99,
                icon='presentation',
                features=['10+ Premium Slides', 'Investor-ready Structure', '1 Revision']
            ),
            Service(
                title='1-on-1 Mentorship',
                description='30-minute career or startup mentoring session with an industry professional.',
                price=39.99,
                icon='users',
                features=['Career Strategy', 'Mock Interview', 'Action Plan']
            )
        ]
        db.session.bulk_save_objects(services)

    db.session.commit()
    print("Database seeded successfully!")
