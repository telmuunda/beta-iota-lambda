---
topic: mechanics
difficulty: 2
answer: 1.257
unit: m
tolerance: 0.01
notes: rigid-body-rotation
source: classic
---

<!-- en -->
# One turn on the ice

A uniform rod of length $L = 1.2\ \text{m}$ lies at rest on smooth ice. It is struck a sharp horizontal
blow at one **end**, perpendicular to the rod.

How far does the centre of the rod travel while the rod makes one complete turn?

<!-- hint -->
You are not given the strength of the blow, so it must cancel. Call the impulse $J$ and write two
equations: one for the momentum, one for the angular momentum about the centre of mass.

<!-- solution -->
Let the impulse be $J$ and the mass $m$. The blow is short, so friction and the motion during it can be
ignored.

- Momentum: $mv = J$.
- Angular momentum about the centre: $I\omega = J\,\dfrac L2$ with $I = \tfrac1{12}mL^2$, so
  $\omega = \dfrac{6J}{mL}$.

Afterwards nothing pushes the rod horizontally: the centre moves at constant $v$ and the rod turns at
constant $\omega$. One turn takes $2\pi/\omega$, and in that time the centre moves

$$
s = v\,\frac{2\pi}{\omega} = \frac Jm\cdot 2\pi\cdot\frac{mL}{6J} = \frac{\pi L}{3} \approx 1.26\ \text{m}.
$$

The strength of the blow and the mass both cancel. Hit harder and the rod moves faster and spins faster in
the same proportion: the track it leaves on the ice is always the same.

For a blow at distance $b$ from the centre, $s = \pi L^2/(6b)$. As $b \to 0$ the rod slides without turning
and $s \to \infty$, as it should.

<!-- mn -->
# Мөсөн дээрх нэг эргэлт

$L = 1.2\ \text{м}$ урттай нэгэн төрлийн саваа гөлгөр мөсөн дээр тайван хэвтэнэ. Түүний нэг **үзүүрт**
саваанд перпендикуляр хэвтээ чиглэлд богино, хүчтэй цохив.

Саваа бүтэн нэг эргэх хугацаанд түүний төв ямар зай туулах вэ?

<!-- hint -->
Цохилтын хүч өгөгдөөгүй тул тэр хураагдах ёстой. Хүчний импульсийг $J$ гээд хоёр тэгшитгэл бич: нэг нь
импульсийн, нөгөө нь масс төвтэй харьцангуй импульсийн моментийн.

<!-- solution -->
Хүчний импульсийг $J$, массыг $m$ гэе. Цохилт маш богино тул үрэлт болон цохилтын үеийн шилжилтийг үл
тооно.

- Импульс: $mv = J$.
- Масс төвтэй харьцангуй импульсийн момент: $I\omega = J\,\dfrac L2$, $I = \tfrac1{12}mL^2$ тул
  $\omega = \dfrac{6J}{mL}$.

Үүний дараа савааг хэвтээ чиглэлд юу ч түлхэхгүй: төв нь тогтмол $v$ хурдтай хөдөлж, саваа тогтмол $\omega$
өнцөг хурдтай эргэнэ. Нэг эргэлт $2\pi/\omega$ хугацаа авах ба энэ хооронд төвийн туулах зай

$$
s = v\,\frac{2\pi}{\omega} = \frac Jm\cdot 2\pi\cdot\frac{mL}{6J} = \frac{\pi L}{3} \approx 1.26\ \text{м}.
$$

Цохилтын хүч ч, масс ч хураагдав. Илүү хүчтэй цохивол саваа ижил харьцаагаар илүү хурдан хөдөлж, илүү
хурдан эргэнэ: мөсөн дээр үлдээх мөр нь үргэлж ижил.

Төвөөс $b$ зайд цохивол $s = \pi L^2/(6b)$. $b \to 0$ үед саваа эргэхгүйгээр гулсах тул $s \to \infty$ болох
нь зүй ёсны.
