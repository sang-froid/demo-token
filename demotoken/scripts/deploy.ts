import { ethers } from "ethers";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import * as dotenv from "dotenv";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  const wallet = new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY!, provider);

  console.log("Déploiement avec le compte:", wallet.address);

  const artifactPath = join(
    __dirname,
    "../artifacts/contracts/DemoToken.sol/DemoToken.json"
  );
  const artifact = JSON.parse(readFileSync(artifactPath, "utf8"));

  const factory = new ethers.ContractFactory(
    artifact.abi,
    artifact.bytecode,
    wallet
  );

  const token = await factory.deploy(wallet.address);
  await token.waitForDeployment();

  const address = await token.getAddress();
  console.log("✅ DemoToken déployé à:", address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});