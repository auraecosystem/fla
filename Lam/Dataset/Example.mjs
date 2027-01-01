// Install: npm install @aws-sdk/client-s3 @smithy/fetch-http-handler
// Save as example.mjs and run: node example.mjs
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { FetchHttpHandler } from "@smithy/fetch-http-handler";

// Set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY
// in your environment before running this example.
const s3 = new S3Client({
  requestHandler: new FetchHttpHandler(),
  endpoint: "https://qubuhub.s3.hf.co",
  region: "us-east-1",
  forcePathStyle: true,
  requestChecksumCalculation: "WHEN_REQUIRED",
  responseChecksumValidation: "WHEN_REQUIRED",
});

const response = await s3.send(new GetObjectCommand({
  Bucket: "SimR",
  Key: "example.txt",
}));
console.log(await response.Body.transformToString());
