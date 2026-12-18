// Shared linear colour and travelling highlights for the door and its world.
export const rainbow = `
      // Each lane carries a soft shaft of light with a narrow bright core.
      float rays(float across, float along, float scale, float speed) {
        float lane = across * scale;
        float seed = fract(sin(floor(lane) * 71.31 + scale) * 429.63);
        float x = fract(lane) - .25 - .5 * seed;
        float wave = along * (3. + seed * 3.) - time * speed + seed * 36.;
        float head = .5 + .5 * cos(wave);
        return (exp(-32.*x*x) * .26 + exp(-720.*x*x)) * head * head;
      }
      vec3 rainbow(float across, float along) {
        float hue = across * .89 + .032 * sin(4. * across - time * .78) + .46;
        vec3 spectrum = .5 + .5 * cos(6.283185 * (hue + vec3(0., -.33333, .33333)));
        float pulse = .5 + .5 * sin(17. * across - 2. * along + time * 1.4);
        float light = rays(across, along, 8., 2.8) + .42 * rays(across, along, 21., 4.2);
        vec3 rgb = .024 + spectrum * spectrum * (.78 + .34 * pulse);
        rgb += (.25 + spectrum) * light + .055 * pulse;
        return rgb;
      }
`;
