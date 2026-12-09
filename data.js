export const users = [
  { id: '1', name: 'Sedera', email: 'sedera@blog.mg', password: '123' },
  { id: '2', name: 'Aina', email: 'aina@blog.mg', password: '123' },
];

export let posts = [
  { id: '1', title: 'Introduction à GraphQL', content: 'GraphQL est puissant...', authorId: '1' },
  { id: '2', title: 'Apollo Server', content: 'Configuration de base...', authorId: '2' },
  { id: '3', title: 'Sécurité JWT', content: 'Protéger vos mutations...', authorId: '1' },
];

export const comments = [
  { id: '1', text: 'Merci pour ce partage !', postId: '1', authorId: '2' },
  { id: '2', text: 'Article très clair.', postId: '1', authorId: '1' },
];