// Google Sheets integration (Replit connector: google-sheet)
import { google } from 'googleapis';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error('X-Replit-Token not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-sheet',
    {
      headers: {
        'Accept': 'application/json',
        'X-Replit-Token': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Google Sheet not connected');
  }
  return accessToken;
}

async function getAuthClient() {
  const accessToken = await getAccessToken();
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  return oauth2Client;
}

export async function getUncachableGoogleSheetClient() {
  const auth = await getAuthClient();
  return google.sheets({ version: 'v4', auth });
}

const SHEET_NAME = 'Cambridge Connect - Requests';
const TAB_NAME = 'Requests';
const HEADERS = ['Timestamp', 'Name', 'Email', 'Request Type', 'Description', 'Search Term', 'Status'];

let sheetId: string | null = null;

async function getOrCreateSheet(): Promise<string> {
  if (sheetId) return sheetId;

  const auth = await getAuthClient();
  const sheets = google.sheets({ version: 'v4', auth });
  const drive = google.drive({ version: 'v3', auth });

  const searchResult = await drive.files.list({
    q: `name = '${SHEET_NAME}' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false`,
    fields: 'files(id)',
  });

  if (searchResult.data.files && searchResult.data.files.length > 0) {
    sheetId = searchResult.data.files[0].id!;
    return sheetId;
  }

  const createResult = await sheets.spreadsheets.create({
    requestBody: {
      properties: { title: SHEET_NAME },
      sheets: [{
        properties: { title: TAB_NAME },
        data: [{
          startRow: 0,
          startColumn: 0,
          rowData: [{
            values: HEADERS.map(h => ({ userEnteredValue: { stringValue: h } }))
          }]
        }]
      }]
    }
  });

  sheetId = createResult.data.spreadsheetId!;
  return sheetId;
}

export interface FeatureRequestData {
  name: string;
  email: string;
  requestType: string;
  description: string;
  searchTerm?: string;
}

export async function addFeatureRequest(data: FeatureRequestData): Promise<{ success: boolean; spreadsheetId: string }> {
  const sid = await getOrCreateSheet();
  const sheets = await getUncachableGoogleSheetClient();

  await sheets.spreadsheets.values.append({
    spreadsheetId: sid,
    range: `${TAB_NAME}!A:G`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }),
        data.name,
        data.email,
        data.requestType,
        data.description,
        data.searchTerm || '',
        'New',
      ]]
    }
  });

  return { success: true, spreadsheetId: sid };
}
