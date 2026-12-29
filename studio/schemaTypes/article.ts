import { defineField, defineType } from 'sanity'
import { CATEGORIES_BLOG } from '../../src/data/categories'
const CATEGORIES = CATEGORIES_BLOG.map((c) => ({ title: c.label, value: c.id }))
export const article = defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    defineField({
      name: 'titre',
      title: 'Titre',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'titre' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'categorie',
      title: 'Catégorie',
      type: 'string',
      options: { list: CATEGORIES, layout: 'radio' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'datePublication',
      title: 'Date de publication',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'auteur',
      title: 'Auteur',
      type: 'string',
    }),
    defineField({
      name: 'tempsLecture',
      title: 'Temps de lecture (minutes)',
      type: 'number',
    }),
    defineField({
      name: 'imageUne',
      title: 'Image principale',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
          description: "Décrit l'image pour l'accessibilité et le SEO. Obligatoire.",
          validation: (r) => r.required(),
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'extrait',
      title: 'Extrait',
      type: 'text',
      rows: 3,
      description: 'Affiché sur la liste des articles et dans les meta descriptions.',
    }),
    defineField({
      name: 'contenu',
      title: 'Contenu',
      type: 'array',
      of: [
        { type: 'block' },
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Texte alternatif',
              type: 'string',
              description: "Décrit l'image pour l'accessibilité et le SEO. Obligatoire.",
              validation: (r) => r.required(),
            }),
            defineField({ name: 'legende', title: 'Légende', type: 'string' }),
          ],
        },
        {
          name: 'video',
          title: 'Vidéo',
          type: 'object',
          fields: [
            defineField({
              name: 'fichier',
              title: 'Fichier vidéo (MP4)',
              type: 'file',
              options: { accept: 'video/mp4' },
              description: 'MP4 H.264, 720p ou 1080p. Viser moins de 40 Mo pour un chargement rapide.',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'titre',
              title: 'Titre de la vidéo',
              type: 'string',
              description: 'Affiché sous la vidéo et repris dans les données structurées (VideoObject).',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              description: 'Une ou deux phrases sur le contenu de la vidéo (SEO).',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'affiche',
              title: 'Image d’aperçu',
              type: 'image',
              description: 'Image affichée avant la lecture et utilisée comme miniature par les moteurs.',
              validation: (r) => r.required(),
            }),
            defineField({
              name: 'dureeSecondes',
              title: 'Durée (secondes)',
              type: 'number',
              validation: (r) => r.required().integer().positive(),
            }),
            defineField({
              name: 'sousTitres',
              title: 'Sous-titres (fichier .vtt)',
              type: 'file',
              options: { accept: '.vtt,text/vtt' },
            }),
            defineField({
              name: 'transcription',
              title: 'Transcription',
              type: 'text',
              rows: 6,
              description: 'Texte de la vidéo, proposé aux visiteurs qui ne peuvent pas l’écouter.',
            }),
          ],
          preview: {
            select: { title: 'titre', media: 'affiche' },
            prepare: ({ title, media }) => ({ title: title || 'Vidéo', subtitle: 'Vidéo', media }),
          },
        },
      ],
    }),
    defineField({
      name: 'seoTitre',
      title: 'Titre SEO',
      type: 'string',
      group: 'seo',
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description SEO',
      type: 'text',
      rows: 2,
      group: 'seo',
    }),
  ],
  groups: [
    { name: 'seo', title: 'SEO' },
  ],
  orderings: [
    {
      title: 'Date (plus récent)',
      name: 'dateDesc',
      by: [{ field: 'datePublication', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      title: 'titre',
      subtitle: 'datePublication',
      media: 'imageUne',
    },
  },
})
