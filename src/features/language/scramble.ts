// "How much is it per night ?" -> "How much is it per night?"
export function joinTokens(tokens: string[]): string {
  return tokens.join(" ").replace(/ ([?.!,])/g, "$1");
}

export function isAcceptedOrder(
  words: string[],
  acceptedOrders: string[][],
): boolean {
  return acceptedOrders.some(
    (order) =>
      order.length === words.length && order.every((w, i) => w === words[i]),
  );
}
