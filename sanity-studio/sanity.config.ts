import { defineConfig, defineField, defineType } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';

// Site Settings Schema
const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Site Title', type: 'string', initialValue: 'Vibe Unisex Salon' }),
    defineField({ name: 'description', title: 'Site Description', type: 'text', rows: 3 }),
    defineField({ name: 'address', title: 'Address', type: 'text', rows: 4 }),
    defineField({ name: 'phone', title: 'Phone Number', type: 'string' }),
    defineField({ name: 'email', title: 'Email', type: 'string' }),
    defineField({ name: 'whatsapp', title: 'WhatsApp Number', type: 'string' }),
    defineField({ name: 'businessHours', title: 'Business Hours', type: 'string' }),
    defineField({ name: 'rating', title: 'Rating', type: 'number', validation: (Rule) => Rule.min(0).max(5) }),
    defineField({ name: 'happyClients', title: 'Number of Happy Clients', type: 'number' }),
    defineField({ name: 'yearsOfExperience', title: 'Years of Experience', type: 'number' }),
    defineField({ name: 'heroImage', title: 'Hero Background Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'aboutImage', title: 'About Section Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'object',
      fields: [
        { name: 'instagram', type: 'url', title: 'Instagram' },
        { name: 'facebook', type: 'url', title: 'Facebook' },
        { name: 'twitter', type: 'url', title: 'Twitter' },
      ],
    }),
  ],
});

// Service Category Schema
const serviceCategory = defineType({
  name: 'serviceCategory',
  title: 'Service Category',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Category Name', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'icon', title: 'Icon Name', type: 'string', description: 'Lucide icon name (e.g., Scissors, Sparkles, Palette, Flower2, HandMetal, Crown, Heart)' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});

// Service Schema
const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Service Name', type: 'string' }),
    defineField({ name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'category', title: 'Category', type: 'reference', to: [{ type: 'serviceCategory' }] }),
    defineField({ name: 'icon', title: 'Icon Name', type: 'string', description: 'Lucide icon name (e.g., Scissors, Sparkles, Crown, Palette, Droplets, Flower2)' }),
    defineField({ name: 'image', title: 'Service Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'startingPrice', title: 'Starting Price', type: 'number' }),
    defineField({ name: 'priceRange', title: 'Price Range', type: 'string', description: 'e.g., ₹500 - ₹2000' }),
    defineField({ name: 'duration', title: 'Duration', type: 'string', description: 'e.g., 30 min, 1 hour' }),
    defineField({ name: 'featured', title: 'Featured Service', type: 'boolean', initialValue: false }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});

// Pricing Package Schema
const pricingPackage = defineType({
  name: 'pricingPackage',
  title: 'Pricing Package',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Package Name', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'price', title: 'Price', type: 'number' }),
    defineField({ name: 'services', title: 'Included Services', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'discount', title: 'Discount Percentage', type: 'number' }),
    defineField({ name: 'featured', title: 'Featured Package', type: 'boolean', initialValue: false }),
    defineField({ name: 'validUntil', title: 'Valid Until', type: 'date' }),
  ],
});

// Staff Schema
const staff = defineType({
  name: 'staff',
  title: 'Staff Member',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string' }),
    defineField({ name: 'role', title: 'Role / Title', type: 'string' }),
    defineField({ name: 'bio', title: 'Bio', type: 'text' }),
    defineField({ name: 'image', title: 'Profile Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'specialties', title: 'Specialties', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'experience', title: 'Years of Experience', type: 'number' }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'object',
      fields: [
        { name: 'instagram', type: 'url', title: 'Instagram' },
        { name: 'linkedin', type: 'url', title: 'LinkedIn' },
      ],
    }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});

// Gallery Item Schema
const galleryItem = defineType({
  name: 'galleryItem',
  title: 'Gallery Item',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Hair Transformation', value: 'hair-transformation' },
          { title: 'Hair Coloring', value: 'hair-coloring' },
          { title: 'Bridal Makeup', value: 'bridal-makeup' },
          { title: 'Salon Interior', value: 'salon-interior' },
          { title: 'Happy Clients', value: 'happy-clients' },
          { title: 'Hair Spa', value: 'hair-spa' },
          { title: 'Hair Styling', value: 'hair-styling' },
        ],
      },
    }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'span', title: 'Grid Span', type: 'number', description: '1 for normal, 2 for large (spans 2 columns)', initialValue: 1 }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});

// Testimonial Schema
const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Client Name', type: 'string' }),
    defineField({ name: 'rating', title: 'Rating', type: 'number', validation: (Rule) => Rule.min(1).max(5) }),
    defineField({ name: 'text', title: 'Testimonial Text', type: 'text' }),
    defineField({ name: 'date', title: 'Date', type: 'string', description: 'e.g., 2 weeks ago, 1 month ago' }),
    defineField({ name: 'image', title: 'Client Photo (optional)', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'service', title: 'Service Received', type: 'string' }),
    defineField({ name: 'featured', title: 'Featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});

// Offer Schema
const offer = defineType({
  name: 'offer',
  title: 'Special Offer',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Offer Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text' }),
    defineField({ name: 'discount', title: 'Discount Percentage', type: 'number' }),
    defineField({ name: 'code', title: 'Offer Code', type: 'string' }),
    defineField({ name: 'validFrom', title: 'Valid From', type: 'date' }),
    defineField({ name: 'validUntil', title: 'Valid Until', type: 'date' }),
    defineField({ name: 'image', title: 'Offer Image', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'services', title: 'Applicable Services', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }] }),
    defineField({ name: 'active', title: 'Active', type: 'boolean', initialValue: true }),
    defineField({ name: 'terms', title: 'Terms and Conditions', type: 'text' }),
  ],
});

// Why Choose Us Item Schema
const whyChooseUsItem = defineType({
  name: 'whyChooseUsItem',
  title: 'Why Choose Us Item',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'string' }),
    defineField({ name: 'icon', title: 'Icon Name', type: 'string', description: 'Lucide icon name (e.g., Users, Award, Crown, Sparkles, Shield, HeartHandshake, TrendingUp, Headphones)' }),
    defineField({ name: 'order', title: 'Display Order', type: 'number' }),
  ],
});

export default defineConfig({
  name: 'vibe-salon-studio',
  title: 'Vibe Unisex Salon - Sanity Studio',
  projectId: '6mtnhi0x',
  dataset: 'production',
  plugins: [structureTool(), visionTool()],
  schema: {
    types: [
      siteSettings,
      serviceCategory,
      service,
      pricingPackage,
      staff,
      galleryItem,
      testimonial,
      offer,
      whyChooseUsItem,
    ],
  },
});
