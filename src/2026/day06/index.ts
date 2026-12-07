import { DaySolution, Solution } from "@/types/solution";
import { readInput } from "@/utils/file-utils";

export function solve(): DaySolution {
  const directory = __dirname;
  const lines = readInput(directory, false).split("\n");

  return { dayNumber: 1, solutions: [part1(lines)] };
}

function part1(lines: string[]): Solution {
  const lights: Map<number, Light> = new Map();

  //first we untangle the lights..

  function getOrCreateLight(id: number): Light {
    if (!lights.has(id)) {
      lights.set(id, { id, connections: new Set() });
    }

    return lights.get(id)!;
  }

  for (const line of lines) {
    const [idStr, connectionsStr] = line.split("-");
    const id = Number(idStr);
    const light = getOrCreateLight(id);

    for (const connectedId of connectionsStr.split(",").map(Number)) {
      const connectedLight = getOrCreateLight(connectedId);

      light.connections.add(connectedId);
      connectedLight.connections.add(id);
    }
  }

  console.log(lights);

  //initial bfs
  const startNode = lights.entries().next().value![1].id;
  const distances = bfs(lights, startNode);
  const centreDistance = Math.sqrt(lights.size) - 1;

  //Get random edge node
  const edgeNode = Array.from(lights.values()).find(
    (light) => light.connections.size === 2,
  )!.id;

  const edgeDistances = bfs(lights, edgeNode);

  const potentialCentreNodes = new Set(
    [...edgeDistances.entries()]
      .filter(([_, distance]) => distance === centreDistance)
      .map(([id]) => id),
  );

  const adjEdgeNode = edgeDistances
    .entries()
    .find(
      ([id, distance]) =>
        distance === centreDistance && lights.get(id)!.connections.size === 2,
    )![0];

  const adjEdgeDistances = bfs(lights, adjEdgeNode);

  const centreNode = adjEdgeDistances
    .entries()
    .find(
      ([id, distance]) =>
        distance === Math.floor(centreDistance) &&
        potentialCentreNodes.has(id!),
    );

  return {
    solutionPart: "01",
    answer: centreNode ? String(centreNode[0]) : "null",
  };
}

function bfs(
  lights: Map<number, Light>,
  startNode: number,
): Map<number, number> {
  const queue: number[] = [startNode];
  const distances = new Map<number, number>([[startNode, 0]]);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const currentDistance = distances.get(current)!;

    for (const neighbor of lights.get(current)!.connections) {
      if (!distances.has(neighbor)) {
        distances.set(neighbor, currentDistance + 1);
        queue.push(neighbor);
      }
    }
  }

  return distances;
}

// function identifyCorner(lights: Map<number, Light>): Set<number> {
//     const corners = new Set<number>();
//     for (const [id, light] of lights.entries()) {
//         if(light.connections.size == 2) {
//             corners.add(id);
//         }
//     }
//     return corners;
// }

type Light = {
  id: number;
  connections: Set<number>;
};
