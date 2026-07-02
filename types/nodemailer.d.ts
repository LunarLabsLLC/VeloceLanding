// nodemailer ships no bundled types and the project uses bun, so avoid pulling
// in @types/nodemailer here; the careers form only needs a transport + sendMail.
declare module "nodemailer";
