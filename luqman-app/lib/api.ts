// api.ts
import axios from 'axios';

const API = 'https://luqman.onrender.com'; // Replace with your actual backend URL

// ---------- Interfaces ----------
export interface GoalOut {
  id: number;
  user_id: number;
  goal_id: string;
  goal_name: string;
  strategy_type: 'Budgeting' | 'Debt' | 'Investment';
  timeline_months: number;
  target_amount: number;
  recommended_monthly_amount: number;
  products: string[];
  allocation?: {
    equity: number;
    fixed_income: number;
  };
  ai_summary: string;
}

// ---------- Auth ----------
export async function loginUser(email: string, password: string): Promise<string> {
  const res = await axios.post(`${API}/login`, { email, password });
  return res.data.access_token;
}

export async function registerUser(email: string, password: string): Promise<string> {
  const res = await axios.post(`${API}/register`, { email, password });
  return res.data.access_token;
}

// ---------- KYC ----------
export async function submitKyc(data: any, token: string): Promise<any> {
  try {
    const res = await axios.post(`${API}/submit-kyc`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.detail || 'KYC submission failed');
  }
}

// ---------- Goals ----------
export async function getUserGoals(token: string): Promise<GoalOut[]> {
  try {
    const res = await axios.get(`${API}/my-goals`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (err: any) {
    throw new Error(err.response?.data?.detail || 'Failed to fetch user goals');
  }
}


// -------- Chatbot ----------
export async function askChatbot(message: string, token: string): Promise<{ reply: string }> {
    try {
      const res = await axios.post(
        `${API}/chat`,
        { message },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.detail || 'Chatbot request failed');
    }
  }
  
  