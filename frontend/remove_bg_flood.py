from PIL import Image

def remove_bg(input_path, output_path, tolerance=50):
    img = Image.open(input_path).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    
    # Flood fill starting from the top-left corner
    target_color = pixels[0, 0]
    
    def color_distance(c1, c2):
        return sum(abs(a - b) for a, b in zip(c1[:3], c2[:3]))

    stack = [(0, 0), (width - 1, 0), (0, height - 1), (width - 1, height - 1)]
    visited = set()
    
    while stack:
        x, y = stack.pop()
        if (x, y) in visited:
            continue
        visited.add((x, y))
        
        if color_distance(pixels[x, y], target_color) <= tolerance:
            pixels[x, y] = (255, 255, 255, 0)
            
            # Add neighbors
            if x > 0: stack.append((x - 1, y))
            if x < width - 1: stack.append((x + 1, y))
            if y > 0: stack.append((x, y - 1))
            if y < height - 1: stack.append((x, y + 1))

    img.save(output_path, "PNG")

remove_bg("public/bust.png", "public/bust.png")
