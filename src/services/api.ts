import { Mother, HealthRecord } from '../app/data/mockData';

// @ts-ignore
const API_URL = "";

// Extracted from mockData to keep polyfills visually rich where backend falls short currently.
// -----------------------------------------------------------------------------------------
const polyfillMotherFields = (id: string) => {
    // We add consistent fake data for purely visual demo properties like nextAncVisit, newbornData, etc.
    const isPostnatal = parseInt(id) % 3 === 0; // Just to show some postnatal randomly
    return {
        nextAncVisit: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        isPostnatal,
        ...(isPostnatal ? {
            deliveryDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            deliveryType: 'normal' as const,
            postnatalWeek: 2,
            postnatalStatus: 'normal' as const,
            mentalHealthScore: 8,
            postnatalHealthRecords: [],
            newbornData: {
                name: 'Baby Card',
                dateOfBirth: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                weight: 3.2,
                weightHistory: [],
                feedingStatus: 'breastfeeding' as const,
                lastFeedingTime: new Date().toISOString(),
                sleepHours: 16,
                nextVaccination: { name: 'BCG', date: new Date(Date.now() + 5 * 24 * 3600000).toISOString().split('T')[0] },
                completedVaccinations: ['Hepatitis B (Birth Dose)'],
                vaccinationSchedule: []
            },
            ashaFollowUps: []
        } : {}),
        criticalAlerts: []
    }
}

// Adapters
// ---------
const adaptMother = (data: any): Mother => {
    const activePregnancy = data.pregnancies && data.pregnancies.find((p: any) => p.status === 'active');
    // If no active pregnancy, just take the first one or default values
    const pregnancy = activePregnancy || (data.pregnancies && data.pregnancies[0]) || {
        pregnancy_week: 0,
        risk_prediction: { risk_level: 'Low' },
        health_records: []
    };

    const mappedHealthRecords: HealthRecord[] = (pregnancy.health_records || [])
        .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map((r: any) => ({
            id: String(r.id),
            date: r.date.split('T')[0],
            bp: r.bp,
            hemoglobin: r.hemoglobin,
            sugar: r.blood_sugar,
            weight: r.weight,
            temperature: r.temperature
        }));

    let riskLevel = (pregnancy.risk_prediction?.risk_level?.toLowerCase() || 'low') as 'low' | 'medium' | 'high';
    
    return {
        id: String(data.id),
        name: data.name,
        age: data.age,
        bloodGroup: data.blood_group,
        village: data.village,
        pregnancyWeek: pregnancy.pregnancy_week || 0,
        riskLevel: riskLevel,
        healthRecords: mappedHealthRecords,
        ...polyfillMotherFields(String(data.id))
    };
}

// API Functions
// --------------
export const getMothers = async (): Promise<Mother[]> => {
    try {
        const response = await fetch(`${API_URL}/get_mothers`);
        const data = await response.json();
        // The API returns basic Mother profile, we fetch detailed for full list 
        // OR we just map the basic. To save calls let's fetch details for all, or adapt basic.
        // Wait, standard list is enough to populate the left panel, but selection needs details.
        // However ASHA component maps over riskLevel and pregnancyWeek immediately on left panel.
        // Let's do a simple map with defaults, then when selected we call getMotherDetails
        return data.map((m: any) => ({
            id: String(m.id),
            name: m.user?.name || `Mother ${m.id}`,
            age: m.age || 25,
            village: m.village || "Unknown",
            pregnancyWeek: 12, // fallback
            riskLevel: 'low' as 'low' | 'medium' | 'high', // fallback
            bloodGroup: m.blood_group || "O+",
            healthRecords: [],
            ...polyfillMotherFields(String(m.id))
        })) as Mother[];
    } catch (e) {
        console.error(e);
        return [];
    }
}

export const getMotherDetails = async (id: string | number): Promise<Mother | null> => {
    try {
        const response = await fetch(`${API_URL}/mother_details/${id}`);
        if (!response.ok) return null;
        const data = await response.json();
        return adaptMother(data);
    } catch (e) {
        console.error(e);
        return null;
    }
}

export const registerMother = async (payload: any): Promise<any> => {
    const response = await fetch(`${API_URL}/register_mother`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return response.json();
}

export const addHealthRecord = async (payload: any): Promise<any> => {
    const response = await fetch(`${API_URL}/add_health_record`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return response.json();
}

export const deleteHealthRecord = async (id: string | number): Promise<any> => {
    const response = await fetch(`${API_URL}/delete_health_record/${id}`, {
        method: 'DELETE'
    });
    return response.json();
}

export const sendNotification = async (payload: any): Promise<any> => {
    const response = await fetch(`${API_URL}/send_notification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    return response.json();
}

export const getNotifications = async (motherId: string | number): Promise<any[]> => {
    const response = await fetch(`${API_URL}/get_notifications/${motherId}`);
    return response.json();
}

export const getGovernmentDashboard = async (): Promise<any> => {
    const response = await fetch(`${API_URL}/government_dashboard`);
    return response.json();
}

export interface ChatHistoryMessage {
    role: 'user' | 'assistant';
    content: string;
}

export interface ChatRequestPayload {
    message: string;
    history: ChatHistoryMessage[];
    context?: {
        pregnancyWeek?: number;
        riskLevel?: string;
        language?: string;
        isPostnatal?: boolean;
    };
}

export const chatWithAI = async (payload: ChatRequestPayload): Promise<{ reply: string }> => {
    const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.detail || data.message || `Request failed (${response.status})`);
    }
    return data;
}
