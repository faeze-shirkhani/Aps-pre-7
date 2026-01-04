// explain the difference between getBy, findBy, queryBy:

// getBy : Searches immediately and Throws Error so we use it for Static elements that must be there.

// queryBy :  Searches immediately and Returns null we must use it for Testing non-existence element(e.g., checking if a modal is gone).

// findBy Returns a Promise if not found Throws error(after 1s) it's good for acync elements
