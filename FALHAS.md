# FALHAS

| data | o que quebrou | menor correçêo | prompt \| infra |
|---|---|---|---|
| 2026-11-14 | shader da fruta nêo compilava (`projectionMatrix` nêo existe no fragment do ShaderMaterial) | declarar `uniform mat4 projectionMatrix;` no fragment | prompt |
| 2026-11-14 | cores do objeto lavadas (sRGB tratado como linear) | `Color().setRGB(..., SRGBColorSpace)` | prompt |
