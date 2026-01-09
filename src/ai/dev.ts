import { config } from 'dotenv';
config();

import '@/ai/flows/faq-chatbot.ts';
import { dev } from 'genkit/dev';

dev();
