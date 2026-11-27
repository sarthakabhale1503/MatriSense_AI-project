from sqlalchemy.orm import Session
from ..models import users, health, notification
import random

def seed_database(db: Session):
    # Check if we already have data
    if db.query(users.User).first():
        return
        
    print("Seeding database...")
    
    villages = ["Rampur", "Laxmipur", "Devagiri", "Sitapur"]
    blood_groups = ["A+", "O+", "B+", "AB+", "O-"]
    
    # 1. Create a Government Officer User
    gov_officer = users.User(name="Govind Sharma", role="Government Officer", phone="9988776655")
    db.add(gov_officer)
    
    # 2. Create some ASHA Workers
    asha = users.User(name="Anita Devi", role="ASHA Worker", phone="9988112233")
    db.add(asha)
    
    db.commit()

    # 3. Create 10 Mothers with varied data
    for i in range(1, 11):
        user = users.User(name=f"Mother {i}", role="Mother", phone=f"88001122{i:02d}")
        db.add(user)
        db.commit()
        db.refresh(user)
        
        mother = users.Mother(
            user_id=user.id,
            age=random.randint(20, 35),
            village=random.choice(villages),
            blood_group=random.choice(blood_groups)
        )
        db.add(mother)
        db.commit()
        db.refresh(mother)
        
        # Create a pregnancy
        week = random.randint(8, 38)
        pregnancy = health.Pregnancy(mother_id=mother.id, pregnancy_week=week, status="active")
        db.add(pregnancy)
        db.commit()
        db.refresh(pregnancy)
        
        # Add 1-3 health records
        num_records = random.randint(1, 3)
        bp_sys = random.randint(110, 150)
        sugar = random.randint(90, 160)
        
        for _ in range(num_records):
            hr = health.HealthRecord(
                pregnancy_id=pregnancy.id,
                bp=f"{bp_sys}/{bp_sys - 40}",
                hemoglobin=random.uniform(9.0, 14.0),
                blood_sugar=sugar,
                weight=random.uniform(50.0, 75.0),
                temperature=98.6 + random.uniform(-0.5, 1.0)
            )
            db.add(hr)
            
        # Determine risk
        risk_level = "Low"
        score = 2.0
        if bp_sys >= 140 or sugar > 140:
            risk_level = "High"
            score = 8.5
            
            # Send alert notification
            notif = notification.Notification(
                mother_id=mother.id,
                message=f"High risk alert detected: BP {bp_sys} / Sugar {sugar}.",
                type="alert"
            )
            db.add(notif)
            
        elif bp_sys >= 130 or sugar > 120:
            risk_level = "Medium"
            score = 5.5
            
        risk = health.RiskPrediction(pregnancy_id=pregnancy.id, risk_level=risk_level, score=score)
        db.add(risk)
        db.commit()

    print("Seeding complete.")
