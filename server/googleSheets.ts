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

export async function getUncachableGoogleSheetClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.sheets({ version: 'v4', auth: oauth2Client });
}

let featureRequestSheetId: string | null = null;

async function getOrCreateSheet(): Promise<string> {
  if (featureRequestSheetId) return featureRequestSheetId;

  const sheets = await getUncachableGoogleSheetClient();
  const drive = google.drive({ version: 'v3', auth: (sheets as any)._options.auth });

  const searchResult = await drive.files.list({
    q: "name = 'Cambridge Connect - Feature Requests' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false",
    fields: 'files(id)',
  });

  if (searchResult.data.files && searchResult.data.files.length > 0) {
    featureRequestSheetId = searchResult.data.files[0].id!;
    return featureRequestSheetId;
  }

  const createResult = await sheets.spreadsheets.create({
    requestBody: {
      properties: { title: 'Cambridge Connect - Feature Requests' },
      sheets: [{
        properties: { title: 'Requests' },
        data: [{
          startRow: 0,
          startColumn: 0,
          rowData: [{
            values: [
              { userEnteredValue: { stringValue: 'Timestamp' } },
              { userEnteredValue: { stringValue: 'Search Query' } },
              { userEnteredValue: { stringValue: 'Status' } },
            ]
          }]
        }]
      }]
    }
  });

  featureRequestSheetId = createResult.data.spreadsheetId!;
  return featureRequestSheetId;
}

export async function addFeatureRequest(searchQuery: string): Promise<{ success: boolean; spreadsheetId: string }> {
  const sheetId = await getOrCreateSheet();
  const sheets = await getUncachableGoogleSheetClient();

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: 'Requests!A:C',
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[
        new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }),
        searchQuery,
        'New',
      ]]
    }
  });

  return { success: true, spreadsheetId: sheetId };
}
