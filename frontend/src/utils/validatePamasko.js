export function validatePamasko({ recipient_name, sender_name, message }) {
  if (!recipient_name.trim()) return "Enter the recipient's name"
  if (!sender_name.trim()) return 'Enter your name'
  if (!message.trim()) return 'Write a message'
  return null
}
