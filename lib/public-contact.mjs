/** Approved public contact data; never place service credentials here. */
export const publicContact={email:'albireno@icloud.com',phone:'+33 7 52 95 27 69',whatsappNumber:'33752952769'};
export function publicWhatsappUrl(message=''){return `https://wa.me/${publicContact.whatsappNumber}?text=${encodeURIComponent(message)}`;}
