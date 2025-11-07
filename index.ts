import { UltraHonkBackend } from "@aztec/bb.js";
import { Noir } from "@noir-lang/noir_js";
import { promises as fs } from "fs";

try {
  const circuitRaw = await fs.readFile("./circuits/target/circuits.json");
  const circuit = JSON.parse(circuitRaw.toString());
  console.log(circuit);
  const noir = new Noir(circuit);
  const backend = new UltraHonkBackend(circuit.bytecode);
  const age = 25;

  console.log("Generating witness...");
  const witness = await noir.execute({ age });
  console.log("Generating proof...");
  // @ts-ignore
  const proof = await backend.generateProof(witness);
  console.log(proof);
} catch (e) {
  console.log(e);
}
