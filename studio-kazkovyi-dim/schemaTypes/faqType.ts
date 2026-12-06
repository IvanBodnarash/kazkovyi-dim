
import { defineField, defineType } from "sanity";

export const faqType = defineType({
    name: "faq",
    title: "FAQ",
    type: "document",

    groups: [
        { name: "es", title: "🇪🇸 Español", default: true },
        { name: "en", title: "🇬🇧 English" },
        { name: "uk", title: "🇺🇦 Українська" },
        { name: "settings", title: "Settings" },
    ],

    fields: [
        // Spanish
        defineField({
            name: "questionES",
            title: "Pregunta",
            type: "string",
            group: "es",
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: "descriptionES",
            title: "Respuesta",
            type: "array",
            group: "es",
            of: [{ type: "block" }],
            validation: (rule) => rule.required(),
        }),

        // English
        defineField({
            name: "questionEN",
            title: "Question",
            type: "string",
            group: "en",
        }),
        defineField({
            name: "descriptionEN",
            title: "Answer",
            type: "array",
            group: "en",
            of: [{ type: "block" }],
        }),

        // Ukrainian
        defineField({
            name: "questionUK",
            title: "Запитання",
            type: "string",
            group: "uk",
        }),
        defineField({
            name: "descriptionUK",
            title: "Відповідь",
            type: "array",
            group: "uk",
            of: [{ type: "block" }],
        }),

        // Settings
        defineField({
            name: "image",
            title: "Image (optional)",
            type: "image",
            group: "settings",
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: "order",
            title: "Display order",
            type: "number",
            group: "settings",
            initialValue: 0,
            validation: (rule) => rule.integer().min(0),
        }),
    ],

    preview: {
        select: {
            title: "questionES",
            subtitle: "questionEN",
            media: "image",
        },
    },
});
