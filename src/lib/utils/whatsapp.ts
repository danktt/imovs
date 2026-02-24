export const generateWhatsappLink = (propertyTitle: string, propertyId: string) => {
    const phone = "5567999999999"; // Telefone da imobiliária de Três Lagoas
    let url = "";
    if (typeof window !== "undefined") {
        url = window.location.href;
    }
    const message = encodeURIComponent(
        `Olá! Vi o imóvel "${propertyTitle}" no site Antigravity e gostaria de mais detalhes.\n\nRef: ${propertyId}\nLink: ${url}`
    );
    return `https://wa.me/${phone}?text=${message}`;
};
