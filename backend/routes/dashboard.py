from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from ..models import health, users, notification
from ..database import get_db

router = APIRouter(tags=["dashboard"])

@router.get("/government_dashboard")
def government_dashboard(db: Session = Depends(get_db)):
    # 1. Total number of registered pregnancies
    total_pregnancies = db.query(health.Pregnancy).count()
    
    # 2. Number of high-risk cases
    high_risk_count = db.query(health.RiskPrediction).filter(health.RiskPrediction.risk_level == "High").count()
    
    # 3. Number of medium-risk cases
    medium_risk_count = db.query(health.RiskPrediction).filter(health.RiskPrediction.risk_level == "Medium").count()
    
    # 4. Number of low-risk cases
    low_risk_count = db.query(health.RiskPrediction).filter(health.RiskPrediction.risk_level == "Low").count()
    
    # 5. Number of missed ANC visits
    # For simulation, let's consider a missed ANC visit if a pregnancy > 12 weeks has <= 1 records etc.
    # We will simulate this by random approximation or by checking alert notifications.
    missed_anc_count = db.query(notification.Notification).filter(
        notification.Notification.type == "missed_anc"
    ).count()
    
    # If no specific 'missed_anc' type is seeded, we could do a rough estimate based on pregnancy weeks vs records count
    if missed_anc_count == 0:
         active_pregnancies = db.query(health.Pregnancy).filter(health.Pregnancy.status == "active").all()
         for p in active_pregnancies:
            # Example rule: 1 visit expected per 4 weeks.
            expected_visits = max(1, p.pregnancy_week // 4)
            actual_visits = len(p.health_records)
            if actual_visits < expected_visits:
                missed_anc_count += 1
    
    # 6. Village-wise distribution of pregnancies
    village_distribution_query = db.query(
        users.Mother.village,
        func.count(health.Pregnancy.id).label('pregnancy_count')
    ).join(health.Pregnancy, users.Mother.id == health.Pregnancy.mother_id)\
     .group_by(users.Mother.village).all()
     
    village_distribution = [{"village": row.village, "count": row.pregnancy_count} for row in village_distribution_query]

    # 7. Recent high-risk alerts (latest 5 cases)
    recent_high_risks = db.query(health.RiskPrediction)\
        .filter(health.RiskPrediction.risk_level == "High")\
        .order_by(health.RiskPrediction.id.desc())\
        .limit(5).all()
        
    recent_alerts = []
    for risk in recent_high_risks:
        pregnancy = risk.pregnancy
        if pregnancy and pregnancy.mother:
            recent_alerts.append({
                "mother_name": pregnancy.mother.user.name,
                "village": pregnancy.mother.village,
                "pregnancy_week": pregnancy.pregnancy_week,
                "score": risk.score,
                "alert": f"High risk identified due to score {risk.score:.1f}"
            })

    return {
        "metrics": {
            "total_pregnancies": total_pregnancies,
            "high_risk_cases": high_risk_count,
            "medium_risk_cases": medium_risk_count,
            "low_risk_cases": low_risk_count,
            "missed_anc_visits": missed_anc_count
        },
        "village_distribution": village_distribution,
        "recent_high_risk_alerts": recent_alerts
    }
