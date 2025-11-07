import { UltraHonkBackend } from "@aztec/bb.js";
import { Noir } from "@noir-lang/noir_js";
import circuit from "./circuits/target/circuits.json" with { type: "json" };

try {
  console.log(circuit);
  // @ts-ignore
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
