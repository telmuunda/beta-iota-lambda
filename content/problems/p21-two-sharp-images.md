---
topic: optics
difficulty: 1
answer: 21
unit: cm
tolerance: 0.01
notes: geometric-optics
source: classic
---

<!-- en -->
# Two sharp images

A candle and a screen stand $D = 100\ \text{cm}$ apart. When a thin converging lens is moved between them, a sharp
image appears on the screen at **two** positions of the lens, $s = 40\ \text{cm}$ apart.

What is the focal length of the lens?

<!-- hint -->
Light paths are reversible. If the lens works with object distance $u$ and image distance $v$, which other pair of
distances must also work?

<!-- solution -->
The lens equation $\dfrac1u + \dfrac1v = \dfrac1f$ does not change if we swap $u$ and $v$. So the second position is the
first one with the distances swapped, and the lens moved by $v - u$:

$$
u + v = D, \qquad v - u = s
\quad\Rightarrow\quad
u = \frac{D-s}2 = 30\ \text{cm}, \quad v = \frac{D+s}2 = 70\ \text{cm}.
$$

$$
f = \frac{uv}{u+v} = \frac{D^2 - s^2}{4D} = \frac{30\times70}{100} = 21\ \text{cm}.
$$

This is **Bessel's method**. It is a good way to measure $f$: only $D$ and a displacement are needed, so it does not
matter where exactly the centre of the lens is inside its mount.

Two more results for free. A sharp image exists only if $s^2 \ge 0$, that is $D \ge 4f$. And the magnifications of the two
images, $v/u$ and $u/v$, have product 1, so the size of the candle is $\sqrt{h_1h_2}$ — it can be found without
touching it.

<!-- mn -->
# Хоёр тод дүрс

Лаа ба дэлгэц $D = 100\ \text{см}$ зайтай байна. Тэдгээрийн хооронд нимгэн цуглуулагч линзийг хөдөлгөхөд хоорондоо
$s = 40\ \text{см}$ зайтай **хоёр** байрлалд дэлгэц дээр тод дүрс гарав.

Линзийн фокусын зай хэд вэ?

<!-- hint -->
Гэрлийн зам эргэх чанартай. Линз биетийн зай $u$, дүрсний зай $v$ үед тод дүрс өгдөг бол өөр ямар хос зайд бас тод
дүрс өгөх ёстой вэ?

<!-- solution -->
Линзийн тэгшитгэл $\dfrac1u + \dfrac1v = \dfrac1f$ нь $u$, $v$-ийн байрыг солиход өөрчлөгдөхгүй. Тиймээс хоёр дахь байрлал
нь эхнийхийн зайнуудыг сольсон тохиолдол бөгөөд линз $v - u$ зайд шилжсэн:

$$
u + v = D, \qquad v - u = s
\quad\Rightarrow\quad
u = \frac{D-s}2 = 30\ \text{см}, \quad v = \frac{D+s}2 = 70\ \text{см}.
$$

$$
f = \frac{uv}{u+v} = \frac{D^2 - s^2}{4D} = \frac{30\times70}{100} = 21\ \text{см}.
$$

Үүнийг **Бесселийн арга** гэдэг. $f$-ийг хэмжих сайн арга: зөвхөн $D$ ба шилжилт хэрэгтэй тул линзийн төв хүрээн дотроо
яг хаана байгаа нь хамаагүй.

Нэмээд хоёр үр дүн үнэгүй гарна. $s^2 \ge 0$ буюу $D \ge 4f$ үед л тод дүрс гарна. Мөн хоёр дүрсийн өсгөлт $v/u$ ба $u/v$-ийн
үржвэр 1 тул лааны хэмжээ $\sqrt{h_1h_2}$ — лаанд гар хүрэлгүйгээр олж болно.
