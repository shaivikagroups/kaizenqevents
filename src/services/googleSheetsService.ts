import Papa from 'papaparse';

// Public Google Sheets CSV Export URLs (raw)
const SHEET_URLS = {
  users: 'https://docs.google.com/spreadsheets/d/1olJiRcGQHhs1bU0LbFeR-i5iKlX53A9sXUiHwSXF6MU/export?format=csv&gid=0',
  logins: 'https://docs.google.com/spreadsheets/d/1olJiRcGQHhs1bU0LbFeR-i5iKlX53A9sXUiHwSXF6MU/export?format=csv&gid=1037440371',
  generativeAI: 'https://docs.google.com/spreadsheets/d/16eCfu21GCne7Mjtjk0qxfpbHkYqfINCG-BRUHvCyTZg/export?format=csv&gid=0',
  pythonAI: 'https://docs.google.com/spreadsheets/d/1M9PNRYV7vNb-H-q9PQND5jKydh9THJFlqXxx7gUZuq8/export?format=csv&gid=0',
  gitGitHub: 'https://docs.google.com/spreadsheets/d/1wj8RxQ17DNEnYGYJQpKl76A7-gBF9dY5nfGEnxXuwes/export?format=csv&gid=0',
  javaAI: 'https://docs.google.com/spreadsheets/d/1Xk80UdTZmrXHOc3agRVZjTRmQMWcaW2EuMjhL72OGi4/export?format=csv&gid=0',
  agenticAI: 'https://docs.google.com/spreadsheets/d/1zJF1CVJOqgjVLDEj3HiayOV1UDG4wBuFGkKpon8avk0/export?format=csv&gid=2009335807'
};

const CACHE_TTL_MS = 60_000;
const sheetCache = new Map<string, { data: unknown[]; expiresAt: number }>();
const inFlightRequests = new Map<string, Promise<unknown[]>>();

function resolveUrl(rawUrl: string): string {
  // Always fetch directly from Google Sheets (Frontend-Only approach)
  return rawUrl;
}

// Generic fetch and parse function with in-flight deduplication and 60s TTL cache
async function fetchSheetData<T>(url: string, mockFallbackData: T[]): Promise<T[]> {
  const now = Date.now();
  const cached = sheetCache.get(url);
  if (cached && cached.expiresAt > now) {
    return cached.data as T[];
  }

  const pending = inFlightRequests.get(url);
  if (pending) {
    return pending as Promise<T[]>;
  }

  const requestPromise = (async (): Promise<T[]> => {
    try {
      const resolvedUrl = resolveUrl(url);
      const response = await fetch(resolvedUrl, {
        signal: typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal ? AbortSignal.timeout(8000) : undefined,
      });
      if (!response.ok) {
        console.warn(`Failed to fetch data: ${response.status}. Using mock data instead.`);
        return mockFallbackData;
      }
      const csvData = await response.text();

      // Check if we got an HTML page (meaning it's not public or redirecting to login)
      if (csvData.trim().toLowerCase().startsWith('<!doctype html>')) {
        console.warn('Received HTML instead of CSV. The Google Sheet might not be public. Using mock data instead.');
        return mockFallbackData;
      }

      return await new Promise<T[]>((resolve) => {
        Papa.parse<T>(csvData, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.data.length === 0) {
              resolve(mockFallbackData);
            } else {
              sheetCache.set(url, { data: results.data, expiresAt: Date.now() + CACHE_TTL_MS });
              resolve(results.data);
            }
          },
          error: (error: Error) => {
            console.error('Parse error, using mock data', error);
            resolve(mockFallbackData);
          }
        });
      });
    } catch (error) {
      console.error('Error fetching sheet data, using mock data:', error);
      return mockFallbackData;
    } finally {
      inFlightRequests.delete(url);
    }
  })();

  inFlightRequests.set(url, requestPromise);
  return requestPromise;
}

// Interfaces based on typical sheet columns (will dynamically access if columns differ)
export interface BaseUser {
  Name?: string;
  Email?: string;
  Phone?: string;
  [key: string]: string | undefined;
}

export interface BootcampRegistration extends BaseUser {
  Timestamp?: string;
  Status?: string;
}

export interface LoginActivity {
  Email?: string;
  Timestamp?: string;
  Status?: string;
  [key: string]: string | undefined;
}

// Mock data for fallback
const MOCK_USERS: BaseUser[] = [
  { Name: 'John Doe', Email: 'john@example.com', Phone: '+1234567890' },
  { Name: 'Jane Smith', Email: 'jane@example.com', Phone: '+0987654321' },
];

const MOCK_LOGINS: LoginActivity[] = [
  { Email: 'john@example.com', 'Last Login': '2023-10-27 10:00:00', Status: 'Success' },
  { Email: 'jane@example.com', 'Last Login': '2023-10-27 11:30:00', Status: 'Success' },
];

const MOCK_BOOTCAMP_REGISTRATIONS: BootcampRegistration[] = [
  { Name: 'Alice Johnson', Email: 'alice@example.com', Timestamp: '2023-10-26 14:00:00', Status: 'Registered' },
  { Name: 'Bob Williams', Email: 'bob@example.com', Timestamp: '2023-10-26 15:20:00', Status: 'Registered' },
];

// Service functions
export const GoogleSheetsService = {
  getUsers: () => fetchSheetData<BaseUser>(SHEET_URLS.users, MOCK_USERS),
  getGenerativeAIRegistrations: () => fetchSheetData<BootcampRegistration>(SHEET_URLS.generativeAI, MOCK_BOOTCAMP_REGISTRATIONS),
  getPythonAIRegistrations: () => fetchSheetData<BootcampRegistration>(SHEET_URLS.pythonAI, MOCK_BOOTCAMP_REGISTRATIONS),
  getGitGithubRegistrations: () => fetchSheetData<BootcampRegistration>(SHEET_URLS.gitGitHub, MOCK_BOOTCAMP_REGISTRATIONS),
  getJavaAIRegistrations: () => fetchSheetData<BootcampRegistration>(SHEET_URLS.javaAI, MOCK_BOOTCAMP_REGISTRATIONS),
  getAgenticAIRegistrations: () => fetchSheetData<BootcampRegistration>(SHEET_URLS.agenticAI, MOCK_BOOTCAMP_REGISTRATIONS),
  getLogins: () => fetchSheetData<LoginActivity>(SHEET_URLS.logins, MOCK_LOGINS),

  
  // Data normalization utils
  normalizeEmail: (email?: string) => (email || '').toLowerCase().trim(),
  
  // For the dashboard to fetch all concurrently
  getAllDashboardData: async () => {
    const [users, genAI, pythonAI, gitGitHub, javaAI, agenticAI] = await Promise.all([
      GoogleSheetsService.getUsers().catch(() => []),
      GoogleSheetsService.getGenerativeAIRegistrations().catch(() => []),
      GoogleSheetsService.getPythonAIRegistrations().catch(() => []),
      GoogleSheetsService.getGitGithubRegistrations().catch(() => []),
      GoogleSheetsService.getJavaAIRegistrations().catch(() => []),
      GoogleSheetsService.getAgenticAIRegistrations().catch(() => [])
    ]);
    
    return {
      users,
      genAI,
      pythonAI,
      gitGitHub,
      javaAI,
      agenticAI,
      lastSync: new Date().toISOString()
    };
  }
};
