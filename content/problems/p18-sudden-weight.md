---
topic: thermo
difficulty: 2
answer: 420
unit: K
tolerance: 0.01
notes: first-law-and-heat-engines
source: classic
---

<!-- en -->
# A weight dropped on a piston

A vertical, thermally insulated cylinder contains a monatomic ideal gas at $T_1 = 300\ \text{K}$ under a
light, frictionless piston. The air outside is at pressure $p_0$. A weight is suddenly placed on the piston; it
presses on the piston with an additional pressure equal to $p_0$. The piston bounces for a while and finally comes
to rest.

What is the final temperature of the gas?

<!-- hint -->
The process is adiabatic but **not** quasi-static, so $pV^\gamma = \text{const}$ is not allowed. The pressure
*outside* the gas, however, is constant the whole time.

<!-- solution -->
During the motion the gas has no single pressure, so we look from outside. The air and the weight push on the
piston with the constant pressure $2p_0$. No heat flows, and at the start and at the end nothing moves, so all
their work goes into the internal energy of the gas:

$$
\tfrac32nR(T_2 - T_1) = 2p_0(V_1 - V_2).
$$

At the start $p_0V_1 = nRT_1$. At the end the piston is at rest, so the gas has pressure $2p_0$ and
$2p_0V_2 = nRT_2$. Substitute:

$$
\tfrac32(T_2 - T_1) = 2T_1 - T_2
\quad\Rightarrow\quad
T_2 = \tfrac75T_1 = 420\ \text{K}.
$$

**Compare with a slow process.** If we add the weight one grain of sand at a time, the compression is reversible and
$T_2 = T_1\,2^{(\gamma-1)/\gamma} = 300\times2^{0.4} = 396\ \text{K}$. The sudden process ends hotter, because the full
weight falls all the way down and the extra work ends up as internal energy. This is a sign of an irreversible process: the
entropy has grown.

<!-- mn -->
# Бүлүүр дээр унасан ачаа

Дулаан тусгаарлагдсан босоо цилиндрт хөнгөн, үрэлтгүй бүлүүрийн доор $T_1 = 300\ \text{K}$ температуртай нэг атомт
идеал хий байна. Гадна агаарын даралт $p_0$. Бүлүүр дээр гэнэт ачаа тавив; ачаа бүлүүрт $p_0$-той тэнцүү нэмэлт
даралт үзүүлнэ. Бүлүүр хэсэг хугацаанд хэлбэлзээд эцэст нь зогсоно.

Хийн эцсийн температур хэд вэ?

<!-- hint -->
Процесс адиабат боловч квазистатик **биш** тул $pV^\gamma = \text{const}$-ийг хэрэглэж болохгүй. Харин хийн *гадна*
талын даралт бүх хугацаанд тогтмол.

<!-- solution -->
Хөдөлгөөний үед хий нэг тодорхой даралтгүй тул гаднаас нь харъя. Агаар ба ачаа хамтдаа бүлүүрийг $2p_0$ тогтмол
даралтаар дарна. Дулаан солилцохгүй, эхэнд ба төгсгөлд юу ч хөдлөхгүй тул тэдний хийсэн бүх ажил хийн дотоод
энергид шилжинэ:

$$
\tfrac32nR(T_2 - T_1) = 2p_0(V_1 - V_2).
$$

Эхэнд $p_0V_1 = nRT_1$. Төгсгөлд бүлүүр тайван тул хийн даралт $2p_0$, $2p_0V_2 = nRT_2$. Орлуулбал:

$$
\tfrac32(T_2 - T_1) = 2T_1 - T_2
\quad\Rightarrow\quad
T_2 = \tfrac75T_1 = 420\ \text{K}.
$$

**Удаан процесстой харьцуулъя.** Ачааг элс шиг ширхэг ширхгээр нь нэмбэл шахалт эргэх (reversible) процесс болж
$T_2 = T_1\,2^{(\gamma-1)/\gamma} = 300\times2^{0.4} = 396\ \text{K}$ байна. Гэнэтийн процесс илүү халуун төгсдөг, учир
нь ачаа бүх жингээрээ доош буух ба илүүдэл ажил хийн дотоод энергид шилжинэ. Энэ бол үл эргэх (irreversible) процессын шинж: энтропи өссөн.
