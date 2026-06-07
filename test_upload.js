import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://jhcmeqtoxomfwmlojgdn.supabase.co";
const supabaseAnonKey = "sb_publishable_ZkQ2T52gUJNl5cIVjV5H7A_tRDGBtWK";

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testUpload() {
  const filePath = `test_upload_${Date.now()}.txt`;
  const fileContent = "This is a test file content.";
  
  const fileBlob = new Blob([fileContent], { type: 'text/plain' });

  console.log(`Attempting to upload to bucket "trade-documents" at path: ${filePath}`);

  try {
    const { data, error } = await supabase.storage
      .from('trade-documents')
      .upload(filePath, fileBlob, {
        contentType: 'text/plain'
      });

    if (error) {
      console.error("Upload failed. Error details:", JSON.stringify(error, null, 2));
    } else {
      console.log("Upload succeeded. Data:", data);
    }
  } catch (err) {
    console.error("Caught Exception:", err);
  }
}

testUpload();
