# Textos para las fotos del caniche (corte Teddy u osito)

**Estado: fotos sin generar.** Son 20 fotos. El perro de las fotos sería un caniche toy; la ficha vale para cualquier caniche.

Modelo `gpt-image-2.5-sunburst`, una variación por foto. Igual que en el maltés: primero la foto final; después la de «antes»; y el resto con la referencia que se indica, conectada con `connect_from`. Los pasos con el pelo largo usan la foto «antes» para que el perro no salga ya cortado.

**Coste estimado (22 dic 2026):** 190 créditos la foto final (comprobado con `estimate_only`) y unos 433 cada una de las otras 19 (precio del maltés), unos 8.400 en total, sin contar repeticiones. Volver a comprobarlo con `estimate_only` antes de generar.

Al terminar: guardar cada foto en `img/`, añadir `img` y las coordenadas de las marcas en `FICHAS.osito`, poner las dos fotos en `ba`, `img:'img/osito-final.jpg'` en `cuts`, decir en `foot` que las fotos son de IA y ejecutar `python3 build-sw.py`.

## Foto final — `osito-final.jpg` (sin referencia; luego sirve de referencia)

Professional studio photograph, photorealistic. A small apricot Toy Poodle with black nose and dark eyes, standing in profile facing left on a grooming table, freshly groomed in a teddy bear pet trim: body coat clipped to an even plush length of about 1.5 centimetres following the body shape; fuller, fluffy legs scissored into soft straight columns; small round furry feet, not shaved; round head with a full, rounded furry muzzle, not shaved; eyes clearly visible from the side; ears short and rounded, blending into the round outline of the head; tail scissored into a soft round pom-pom. Neutral light grey background, soft even lighting, sharp detail on the curly coat texture. No people, no text.

## Antes — `o-antes.jpg` (referencia: foto «final»)

Use the reference image: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size), same pose standing in profile facing left, same grooming table, same plain light grey studio background and lighting. Show this dog BEFORE grooming: the whole curly coat is long, uneven and overgrown, several centimetres long on body and legs; hair falls over the eyes; shapeless muzzle and cheeks; long ears heavy with hair; feet hidden under the hair; bushy untrimmed tail. Clean dog, not neglected. Photorealistic, sharp detail. No people, no text.

## Uñas y almohadillas — `o-unas.jpg` (referencia: foto «antes»)

Use the reference image for the dog's identity AND coat: the exact same small apricot Toy Poodle with the same long, overgrown, untrimmed curly coat (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up: a groomer's hand gently holds the front paw and a small dog nail clipper trims only the very tip of one nail; the paw pads are visible. The dog has NOT been groomed yet: long curly hair around the paw and over the face. Sharp detail, soft background. No text.

## Oídos — `o-oidos.jpg` (referencia: foto «antes»)

Use the reference image for the dog's identity AND coat: the exact same small apricot Toy Poodle with the same long, overgrown, untrimmed curly coat (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up: a groomer gently lifts the long hairy ear flap and wipes only the visible outer part of the inside of the ear with a soft cotton pad. Nothing is inserted into the ear canal. The dog has NOT been groomed yet. Sharp detail, soft background. No text.

## Zona higiénica — `o-higiene.jpg` (referencia: foto «antes»)

Use the reference image for the dog's identity AND coat: the exact same small apricot Toy Poodle with the same long, overgrown, untrimmed curly coat (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Discreet photo: the dog stands on a grooming table, the groomer gently lifts one hind leg a little and uses a cordless clipper to cut the hair short on the lower belly just in front of the hind leg (sanitary trim). Modest framing, nothing explicit shown. The dog has NOT been groomed yet: long curly coat on back, sides, legs and head. Sharp detail, soft background. No text.

## Cepillado — `o-cepillado.jpg` (referencia: foto «antes»)

Use the reference image for the dog's identity AND coat: the exact same small apricot Toy Poodle with the same long, overgrown, untrimmed curly coat (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. The dog stands on a grooming table while a groomer lifts a layer of curly hair on its side with one hand and brushes the layer below down to the skin with a slicker brush (line brushing); a metal comb and a spray bottle lie on the table. Sharp detail, soft background. No text.

## Secado — `o-secado.jpg` (referencia: foto «antes»)

Use the reference image for the dog's identity AND coat: the exact same small apricot Toy Poodle with the same long, overgrown, untrimmed curly coat (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Right after the bath, still untrimmed, the dog stands on a grooming table while a groomer dries it with a professional stand dryer nozzle, brushing with a slicker brush exactly where the air hits. The dried part of the coat is blown out straight and fluffy; the rest is still curly and damp. Sharp detail, soft background. No text.

## Lomo y costados — `o-lomo.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Side view. A groomer holds an electric clipper fitted with a metal guard comb flat on the dog's back and moves it from behind the neck toward the tail, following the hair growth. One even, plush band about 1.5 centimetres long runs along the spine, clearly contrasting with the long, fluffy, blown-out uncut coat on the sides. Head, legs and belly are still long and untrimmed. Sharp detail, soft background. No text.

## Grupa y muslos — `o-traseras.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Rear three-quarter view. The back and sides are already clipped to an even plush length of about 1.5 centimetres. A groomer moves an electric clipper with a metal guard comb downward over the rump and the back of the thigh, following the hair growth. Feet, lower legs, front legs, tail and head are still long and untrimmed. Sharp detail, soft background. No text.

## Garganta, cuello y pecho — `o-cuello.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Front three-quarter view. The body is already clipped to an even plush length of about 1.5 centimetres. The groomer lifts one ear out of the way and moves an electric clipper with a metal guard comb DOWNWARD on the throat and neck toward the chest. Head, face, ears and front legs are still long and untrimmed. Sharp detail, soft background. No text.

## Línea del vientre — `o-vientre.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Side view at table level. The body is already clipped to an even plush length of about 1.5 centimetres. The groomer uses thinning shears along the underside of the belly to remove stray hairs, leaving a clean natural line that rises toward the chest. Legs, feet and head are still long and untrimmed. Sharp detail, soft background. No text.

## Pies — `o-pies.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up at table level. The body is already clipped to an even plush length of about 1.5 centimetres. The groomer uses curved shears around one front foot, shaping it into a tight, round, furry foot; it is NOT shaved. The leg above is still full and untrimmed. Cut hair on the table. Sharp detail, soft background. No text.

## Patas traseras en columna — `o-columnas.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. View from behind, modest framing with the tail hanging naturally. The body is already clipped to an even plush length of about 1.5 centimetres. The feet are already round. The groomer uses curved shears on the inside of one hind leg so both hind legs look like two parallel fluffy columns. The head is still untrimmed. Sharp detail, soft background. No text.

## Patas delanteras en columna — `o-delanteras.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Front view. The body is already clipped to an even plush length of about 1.5 centimetres. The feet are already round. The groomer combs up the hair of one front leg and trims its outer side with long straight shears working downward, forming a full, fluffy straight column from elbow to foot. The head is still untrimmed. Sharp detail, soft background. No text.

## Cola — `o-cola.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up of the rear half of the dog from the side, modest framing. The body is already clipped to an even plush length of about 1.5 centimetres. The groomer holds the tail and shapes it into a soft round pom-pom with thinning shears. Sharp detail, soft background. No text.

## Ojos — `o-ojos.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up of the face. The hair on the head, muzzle and ears is still long and untrimmed. The groomer steadies the head by the chin and uses small thinning shears, pointing away from the eye, to clear the hair at the inner corner of one eye. The bridge of the nose keeps its hair. Sharp detail, soft background. No text.

## Frente y entrecejo — `o-frente.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up of the face from the side. The eye corners are already clear; the topknot, muzzle and ears are still long. The groomer holds curved shears angled outward, away from the eyes, and trims the fringe above the eyes from one eye corner to the other. Sharp detail, soft background. No text.

## Hocico y mandíbula — `o-hocico.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up of the face, front three-quarter view, mouth closed. The eyes are already clear. The groomer places a thumb just under the nose, keeping the tongue protected, and rounds the muzzle and jaw with curved shears from the nose toward the cheek. The muzzle stays furry, NOT shaved. The topknot and ears are still long. Sharp detail, soft background. No text.

## Mejillas y coronilla — `o-cabeza.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up of the head, front view. The muzzle is already round and furry and the eyes are clear. The groomer uses curved shears to blend the cheek into the ear and the topknot, giving the head a soft round outline: one side finished, the other still long. The ears are still long. Sharp detail, soft background. No text.

## Orejas — `o-orejas.jpg` (referencia: foto «final»)

Use the reference image for the dog's identity: the exact same small apricot Toy Poodle (same face, black nose, dark eyes, size). Photorealistic photo in a professional grooming salon. Close-up of the head from the side. The head is already round. The groomer combs the ear hair down and rounds the bottom edge of the ear with curved shears, so the ear blends into the round outline of the head. Sharp detail, soft background. No text.
