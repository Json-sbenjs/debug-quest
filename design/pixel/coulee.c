/* Automate « sable qui tombe » de la forge : metal liquide, chaleur, etincelles.
   mat : 0 vide, 1 solide, 2 liquide, 3 metal fige, 4 puits (avale le liquide). */
#include <stdlib.h>
#define W 640
#define H 360
#define NP 4000
typedef struct { float x, y, vx, vy, t; int vie, type; } grain_t;
static grain_t P[NP];
static unsigned s = 12345;
static float rnd(void) { s ^= s << 13; s ^= s >> 17; s ^= s << 5; return (s & 0xffffff) / 16777216.f; }
void graine(unsigned v) { s = v; for (int i = 0; i < NP; i++) P[i].vie = 0; }
/* type 0 : metal qui redevient cellule ; 1 : etincelle qui s'eteint */
void jet(float x, float y, float vx, float vy, float dv, float t, int n, int type, int vie) {
    for (int i = 0; i < NP && n > 0; i++) if (P[i].vie <= 0) {
        P[i] = (grain_t){x + rnd() * 3 - 1.5f, y + rnd() * 3 - 1.5f, vx + (rnd() - .5f) * dv, vy + (rnd() - .5f) * dv, t + (rnd() - .5f) * .16f, (int)(vie * (.4f + .6f * rnd())), type};
        n--;
    }
}
#define A(x, y) ((y) * W + (x))
static void swap(unsigned char *m, float *t, int a, int b) { unsigned char c = m[a]; float u = t[a]; m[a] = m[b]; t[a] = t[b]; m[b] = c; t[b] = u; }
void pas(unsigned char *m, float *t, float *tmp, float froid, int k) {
    while (k--) {
        for (int i = 0; i < NP; i++) if (P[i].vie > 0) {
            grain_t *p = &P[i]; float ox = p->x, oy = p->y; p->vy += .07f; p->x += p->vx; p->y += p->vy; p->vie--;
            if (p->type) p->t -= .012f;
            int x = (int)p->x, y = (int)p->y;
            if (x < 1 || x >= W - 1 || y >= H - 1) { p->vie = 0; continue; }
            if (y < 1) continue;
            if (m[A(x, y)] && (m[A(x, y)] != 2 || (p->vy > 2.6f && y < H - 3 && m[A(x, y) + W] && m[A(x, y) + 2 * W]))) {
                if (p->type) { p->vx *= .6f; p->vy *= -.4f; p->x = ox; p->y = oy; continue; }
                int cx = (int)ox, cy = (int)oy;
                for (int j = 0; j < 14 && cy > 1 && m[A(cx, cy)]; j++) cy--;
                if (!m[A(cx, cy)]) { m[A(cx, cy)] = 2; t[A(cx, cy)] = p->t; }
                if (rnd() < .10f) { p->type = 1; p->vy = -1.f - rnd() * 1.6f; p->vx = (rnd() - .5f) * 2.4f; p->x = ox; p->y = oy; p->vie = 26; } else p->vie = 0;
            }
        }
        for (int y = H - 2; y > 0; y--) {
            int d = rnd() < .5f ? 1 : -1;
            for (int i = 1; i < W - 1; i++) {
                int x = d > 0 ? i : W - 1 - i, a = A(x, y);
                if (m[a] != 2) continue;
                if (m[a + W] == 4 || m[a + 1] == 4 || m[a - 1] == 4) { m[a] = 0; t[a] = 0; continue; }
                if (!m[a + W]) { swap(m, t, a, a + W); continue; }
                int e = rnd() < .5f ? 1 : -1;
                if (!m[a + W + e] && !m[a + e]) { swap(m, t, a, a + W + e); continue; }
                if (!m[a + W - e] && !m[a - e]) { swap(m, t, a, a + W - e); continue; }
                int b = a, n = 0, r = 2 + (int)(13 * t[a]);
                while (n < r && x + e * (n + 1) > 0 && x + e * (n + 1) < W - 1 && !m[b + e]) { b += e; n++; if (!m[b + W]) break; }
                if (n) swap(m, t, a, b);
                else if (m[a + W] == 2 && rnd() < .2f) { float u = t[a]; t[a] = t[a + W]; t[a + W] = u; }
            }
        }
        for (int y = 1; y < H - 1; y++) for (int x = 1; x < W - 1; x++) {
            int a = A(x, y); tmp[a] = t[a];
            if (m[a] == 1 || m[a] == 3) { float v = (t[a - 1] + t[a + 1] + t[a - W] + t[a + W]) * .25f; tmp[a] = (t[a] * .55f + v * .45f) * .990f; }
            else if (m[a] == 2) { float q = froid * ((!m[a - W]) * 1.6f + .4f); tmp[a] = t[a] - q; if (tmp[a] < .30f) m[a] = 3; }
            else tmp[a] = 0;
        }
        for (int i = 0; i < W * H; i++) t[i] = tmp[i];
    }
}
int lire(float *o) { int n = 0; for (int i = 0; i < NP; i++) if (P[i].vie > 0) { o[n * 4] = P[i].x; o[n * 4 + 1] = P[i].y; o[n * 4 + 2] = P[i].t; o[n * 4 + 3] = (float)P[i].type; n++; } return n; }
