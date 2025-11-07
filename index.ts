import { UltraHonkBackend } from "@aztec/bb.js";
import { Noir } from "@noir-lang/noir_js";
import circuit from "./circuits/target/circuits.json";

const noir = new Noir(circuit);
const backend = new UltraHonkBackend(circuit.bytecode);
