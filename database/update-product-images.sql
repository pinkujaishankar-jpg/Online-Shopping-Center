-- Fix broken image URLs and descriptions for specific products
USE OnlineShoppingDB;
GO

UPDATE products SET
    image_url = 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=300&fit=crop',
    description = 'Stylish blue denim jacket with button closure, chest pockets, and a comfortable relaxed fit. Perfect for casual outings and layering.'
WHERE name = 'Women Denim Jacket';

UPDATE products SET
    image_url = 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop',
    description = 'Elegant handwoven pure silk saree with intricate border design. Includes matching blouse piece. Ideal for weddings, festivals, and celebrations.'
WHERE name = 'Silk Saree';

UPDATE products SET
    image_url = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=300&fit=crop',
    description = 'By Robert C. Martin (Uncle Bob). A handbook of agile software craftsmanship covering clean functions, meaningful names, classes, and professional coding practices. Published by Prentice Hall.'
WHERE name = 'Clean Code';

GO
