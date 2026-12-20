/** Four miniature studies, composed in a 400 × 250 viewport. */
type Brush = CanvasRenderingContext2D
type Paint = string | CanvasGradient
const { sin, cos, PI, hypot } = Math
const tau = PI * 2

function ramp(c: Brush, x: number, y: number, x2: number, y2: number, ...colors: string[]) {
  const gradient = c.createLinearGradient(x, y, x2, y2)
  colors.forEach((v, i) => gradient.addColorStop(i / (colors.length - 1), v))
  return gradient
}

function plate(c: Brush, x: number, y: number, w: number, h: number, r: number, fill: Paint, edge?: Paint) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fillStyle = fill
  c.fill()
  if (edge) {
    c.strokeStyle = edge
    c.lineWidth = 0.85
    c.stroke()
  }
}

function dot(c: Brush, x: number, y: number, r: number, fill: Paint) {
  c.fillStyle = fill
  c.beginPath()
  c.arc(x, y, r, 0, tau)
  c.fill()
}

function halo(c: Brush, x: number, y: number, r: number, tint: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, tint)
  g.addColorStop(1, tint.slice(0, 7) + '00')
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
}

// Both screens follow the same sunrise. The foreground ridges move faster.
function landscape(c: Brush, t: number, ratio: number) {
  const x = 56 + 10 * sin(t * 0.6)
  const y = 31 + 9 * cos(t * 0.8)
  c.fillStyle = ramp(c, 0, 0, 0, 100, '#292063', '#9061dd', '#ffb8d2', '#ffe0c5')
  c.fillRect(0, 0, 100, 100)
  halo(c, x, y, 45, '#ffd9cfdd')
  c.save()
  c.translate(x, y)
  c.scale(ratio, 1)
  dot(c, 0, 0, 15, '#fff6df')
  c.restore()
  for (let i = 0; i < 5; i++) {
    c.beginPath()
    c.moveTo(-2, 102)
    for (let j = -2; j <= 102; j += 1.5) {
      const a = j * 0.078 + i * 4 + sin(t * 0.6) * 0.26 * i
      c.lineTo(j, 51 + i * 10 + 9 * sin(a) - 4 * cos(2.62 * a) + 2.2 * sin(4.5 * a))
    }
    c.lineTo(102, 102)
    c.fillStyle = ['#b988ec', '#8672df', '#5148ac', '#353175', '#191a46'][i]
    c.fill()
  }
}

function interfaceStudy(c: Brush, t: number, tilt: number) {
  c.save()
  c.transform(1, -0.06 + tilt * 0.06, -0.06, 1, -22, 3 * sin(t))
  plate(c, -121, -77, 246, 150, 12, '#15143a77', '#debfff44')
  plate(c, -115, -71, 246, 150, 12, '#423971aa', '#debfff70')
  plate(c, -109, -65, 246, 150, 12, ramp(c, -100, -55, 90, 90, '#3b3e71', '#171833', '#242645'), '#e1daffc0')
  for (let i = 0; i < 3; i++) dot(c, -95 + i * 7, -54, 1.8, ['#fcacae', '#fddc95', '#92edd6'][i])
  plate(c, -55, -57, 130, 6, 3, '#9b95ce38')
  c.save()
  plate(c, -98, -42, 224, 116, 7, '#171531')
  c.clip()
  c.translate(-98, -42)
  c.scale(2.24, 1.16)
  landscape(c, t, 116 / 224)
  c.fillStyle = ramp(c, 0, 0, 90, 0, '#1a1432ee', '#34276388', '#42386a00')
  c.fillRect(0, 0, 100, 100)
  c.restore()
  c.fillStyle = '#fffaff'
  c.font = 'italic 27px Georgia, serif'
  c.fillText('Alba', -81, 4)
  for (let i = 0; i < 2; i++) plate(c, -80, 13 + i * 6, 71 - i * 20, 2, 1, '#eee8ffd9')
  const pulse = Math.max(0, cos(t * 1.65)) ** 8
  plate(c, -80, 33, 45 + pulse * 10, 13, 7, '#ffffffe8')
  plate(c, -71, 39, 22, 1.5, 1, '#58456f')
  c.restore()
  c.save()
  c.translate(104 + 6 * cos(t), 24 + 6 * sin(t + 2))
  c.rotate(0.085 + 0.04 * cos(t * 0.8) + 0.12 * tilt)
  plate(c, -33, -65, 66, 130, 13, '#0d0e25', '#dddcff')
  c.save()
  plate(c, -29, -61, 58, 122, 10, '#4e4085')
  c.clip()
  c.translate(-38, -61)
  c.scale(0.76, 1.22)
  landscape(c, t, 122 / 76)
  c.restore()
  plate(c, -9, -58, 18, 4, 2, '#121126')
  plate(c, -20, 38, 40, 9, 5, '#fffaff')
  c.restore()
  c.save()
  c.translate(-78 + 48 * (1 - cos(t * 1.65)), 45 + 17 * sin(t * 1.65))
  halo(c, 5, 8, 21, '#8dcfff88')
  c.rotate(-0.16)
  c.beginPath()
  c.moveTo(0, 0)
  c.lineTo(19, 15)
  c.lineTo(9, 15)
  c.lineTo(2, 23)
  c.closePath()
  c.fillStyle = '#faffff'
  c.fill()
  c.strokeStyle = '#594a8b'
  c.stroke()
  c.restore()
}

// Three separate prints fan open around a common point below the frame.
function printStudy(c: Brush, t: number, tilt: number) {
  const spread = 0.32 + 0.092 * sin(t * 0.85)
  c.translate(0, -6)
  for (const side of [-1, 1, 0]) {
    c.save()
    c.translate(0, 140)
    c.rotate(side * spread + 0.06 * sin(t + side) + tilt * 0.08)
    c.translate(side * 11, -145)
    const ink = side < 0 ? ['#112e6f', '#70ede7'] : side ? ['#ff9286', '#851acc'] : ['#ecd9ff', '#a69afe']
    plate(c, -64, -82, 128, 164, 5, ramp(c, -64, -82, 58, 82, ...ink), '#f4ebffdf')
    c.clip()
    c.translate(0, 10)
    c.rotate(side * t * 0.24)
    for (let i = 0; i < 46; i++) {
      const angle = i * 0.104 + t * 0.18
      c.beginPath()
      c.ellipse(0, 0, 65 + i * 0.42, 16 + i * 0.35, angle, 0, tau)
      c.lineWidth = 0.85
      c.strokeStyle = side ? '#ffffff8a' : '#6540ab52'
      c.stroke()
    }
    if (!side) {
      c.fillStyle = '#1c1340'
      c.font = 'italic 96px Georgia, serif'
      c.textAlign = 'center'
      c.fillText('A', 0, 24)
      plate(c, -51, -79, 20, 2, 1, '#3c286b')
      plate(c, -51, -74, 33, 1, 1, '#62458d')
      for (let j = 0; j < 4; j++) dot(c, 50 - j * 11, 59, 4, ['#fd8895', '#612dba', '#dbedff', '#1c1340'][j])
      c.strokeStyle = '#fffbec'
      c.lineWidth = 1.35
      c.beginPath()
      c.moveTo(-76, 43)
      c.bezierCurveTo(-20, -2 + 13 * sin(t), 22, 30 + 17 * cos(t), 72, -45)
      c.stroke()
    }
    c.restore()
  }
}

// A slowly twisting ribbon of light with three moving wavefronts.
function motionStudy(c: Brush, t: number, tilt: number) {
  c.scale(1, 0.87)
  c.rotate(-0.15 + tilt * 0.085 + 0.07 * sin(t * 0.4))
  c.globalCompositeOperation = 'lighter'
  const a = t * 0.77
  // Reuse a single pair of coordinates for all strands and their particles.
  let x = 0,
    y = 0
  const path = (u: number, v: number) => {
    const twist = 3 * u + a * 2 + v * 0.64
    const width = 23 + 12 * sin(4 * u - a)
    x = 128 * cos(u) + width * v * sin(twist) + 9 * sin(3 * u + a)
    y = (45 + 10 * sin(a)) * sin(2 * u) + width * v * cos(twist) + 12 * cos(3 * u - a)
  }
  const gradient = ramp(c, -140, 0, 140, 0, '#45eaff', '#529dff', '#b67cfb', '#ff73ce', '#dbbbff')
  c.strokeStyle = gradient
  for (let i = 0; i < 45; i++) {
    c.beginPath()
    for (let j = 0; j <= 146; j++) {
      path((tau * j) / 146, i / 22 - 1)
      c.lineTo(x, y)
    }
    c.closePath()
    c.lineWidth = i % 8 ? 0.72 : 1.15
    c.globalAlpha = i % 8 ? 0.29 : 0.65
    c.stroke()
  }
  // The sparks are tied to the same spline as the silk, with a wider spread
  // on the outside of turns. Their phase is deterministic when scrolling.
  for (let i = 0; i < 340; i++) {
    const u = i * 2.4 + a * (0.42 + 0.08 * sin(i))
    path(u, 1.4 * sin(i * 1.33))
    const scatter = 2 + 11 * cos(4 * u) ** 2
    c.globalAlpha = 0.48 + 0.42 * sin(i + 4 * a)
    dot(c, x + scatter * cos(i * 83), y + scatter * sin(i * 17), 0.4 + 0.9 * cos(i * 29) ** 6, '#d6dfff')
  }
  for (let i = 0; i < 3; i++) {
    const u = a * 1.4 + (i * tau) / 3 + 0.28 * sin(3 * a + i)
    const v = sin(a * 1.8 + i)
    for (let j = 64; j >= 0; j--) {
      path(u - j * 0.016, v)
      c.globalAlpha = (1 - j / 65) ** 2
      dot(c, x, y, 1.9, gradient)
      if (!j) {
        halo(c, x, y, 26, i === 1 ? '#99ecff7c' : '#de9dff69')
        c.save()
        c.translate(x, y)
        c.scale(1, 0.07)
        halo(c, 0, 0, 39, '#deaafaed')
        c.restore()
        dot(c, x, y, 3, '#ffffff')
      }
    }
  }
  c.globalAlpha = 1
}

// Perspective projection of a trefoil. Each metal fin is a circular section
// perpendicular to the local tangent. Draw the farthest sections first.
function sculpture(c: Brush, t: number, tilt: number) {
  const a = 0.48 + 0.34 * cos(t * 0.58) + tilt * 0.6,
    b = t * 0.29
  const ca = cos(a),
    sa = sin(a),
    cb = cos(b),
    sb = sin(b)
  const count = 156
  halo(c, 0, 0, 130, '#5d56ff57')
  const points = Array.from({ length: count }, (_, i) => {
    const u = (tau * i) / count
    const r = 56 + 23 * cos(3 * u)
    const x = r * cos(2 * u),
      y = r * sin(2 * u),
      z = 34 * sin(3 * u)
    const py = y * ca - z * sa
    return { x: x * cb - py * sb, y: x * sb + py * cb, z: y * sa + z * ca, i }
  })
  const edge = ramp(c, -76, -70, 62, 85, '#dcfaff', '#9291ff', '#efe3ff', '#9be3ff', '#8662ed')
  // A dark continuous inner tube keeps gaps between the fins shaded in profile.
  c.beginPath()
  for (const p of points) {
    const perspective = 420 / (420 - p.z)
    c.lineTo(p.x * perspective, p.y * perspective)
  }
  c.closePath()
  c.strokeStyle = '#191549'
  c.lineWidth = 28
  c.stroke()
  for (const p of [...points].sort((a, b) => a.z - b.z)) {
    const q = points[(p.i + 1) % count],
      l = points[(p.i + count - 1) % count]
    const dx = q.x - l.x,
      dy = q.y - l.y,
      dz = q.z - l.z
    const ratio = dz / hypot(dx, dy, dz),
      perspective = 420 / (420 - p.z)
    const x = p.x * perspective,
      y = p.y * perspective
    const radius = (21 + 3 * sin((p.i * tau * 6) / count + t)) * perspective
    const angle = Math.atan2(dy, dx)
    const light = radius * (0.54 * sin(angle + 0.6) + 0.14 * sin(t))
    const material = ramp(
      c,
      x - light,
      y - radius,
      x + light,
      y + radius,
      '#231970',
      '#bfa6ff',
      '#f6f5ff',
      '#786ad6',
      '#292071',
      '#181338',
      '#5486d4',
      '#c9fcff',
    )
    c.beginPath()
    c.ellipse(x, y, Math.max(1, radius * Math.abs(ratio)), radius, angle, 0, tau)
    c.fillStyle = material
    c.fill()
    c.strokeStyle = edge
    c.lineWidth = 1.28
    c.stroke()
    c.fillStyle = 'rgba(5, 6, 48, ' + (0.35 - 0.004 * p.z) + ')'
    c.fill()
  }
}

export const studies = [interfaceStudy, printStudy, motionStudy, sculpture]
