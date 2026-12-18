---
sidebar_position: 1
title: Enlace de datos
title_meta: 'Java data binding: connect forms to your model'
hide_table_of_contents: true
hide_giscus_comments: true
description: >-
  Conecta los componentes de interfaz de webforJ con los modelos del backend
  Java mediante sincronización bidireccional, validación y transformación con
  BindingContext.
_i18n_title_hash: e6823146440d01364375e13d56daf0fb
_i18n_description_hash: 5b11f79b578884709b0cec6e700dcc79
_i18n_hash: 75d09e2278ebe54cb17f4dbc69444449
---
<Head>
  <style>{`
  .container {
    max-width: 65em !important;
  }
  `}</style>
</Head>

<!-- vale off -->
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import DocCardList from '@theme/DocCardList';

<!-- vale on -->

 webforJ incluye una característica de enlace de datos que integra componentes de UI con modelos de datos de backend en aplicaciones Java. Esta función cierra la brecha entre la interfaz de usuario y la capa de datos para que los cambios en la UI se reflejen en el modelo de datos y viceversa, reduciendo la complejidad del manejo de eventos y la sincronización de datos.

<AISkillTip skill="webforj-building-forms" />

## Concepto {#concept}

La siguiente demostración muestra una aplicación sencilla de webforJ para registrar superhéroes utilizando el enlace de datos de webforJ. La aplicación consta de dos partes principales: `HeroRegistration.java` y `Hero.java`.

En `HeroRegistration.java`, el código configura la interfaz de usuario con un `TextField` para ingresar el nombre del héroe, un `ComboBox` para seleccionar un superpoder, y un `Button` para enviar el registro.

La clase `Hero` define el modelo de datos con restricciones de validación en el nombre y el poder del héroe. Las entradas deben ser válidas y cumplir con criterios específicos, como longitud y patrón.

La aplicación utiliza el `BindingContext` para enlazar componentes de UI con las propiedades del objeto `Hero`. Cuando un usuario hace clic en el botón de enviar, la aplicación escribe los datos ingresados en el formulario de vuelta al bean `Hero` si son válidos.

<Tabs>
<TabItem value="HeroRegistration" label="HeroRegistration.java">

```java showLineNumbers
public class HeroRegistration extends App {

  private TextField name = new TextField("Texto");
  private ComboBox power = new ComboBox("Poder");
  private Button submit = new Button("Enviar Solicitud");
  private FlexLayout layout = FlexLayout.create(name, power, submit).vertical().build()
      .setStyle("margin", "20px auto").setMaxWidth("400px");

  @Override
  public void run() throws WebforjException {
    power.insert("Volador", "Invisible", "Visión Láser", "Velocidad", "Teletransportación");

    BindingContext<Hero> context = BindingContext.of(this, Hero.class, true);
    Hero bean = new Hero("Superman", "Volador");

    // reflejar los datos del bean en el formulario
    context.read(bean);

    submit.onClick(e -> {
      // escribir los datos del formulario de vuelta al bean
      ValidationResult results = context.write(bean);

      if (results.isValid()) {
        // hacer algo con el bean
        // repository.persist(bean)
      }
    });

    Frame frame = new Frame();
    frame.add(layout);
  }
}
```

</TabItem>
<TabItem value="Hero" label="Hero.java">

```java showLineNumbers
public class Hero {

  @NotEmpty(message = "El nombre no puede estar vacío")
  @Length(min = 3, max = 20)
  private String name;

  @NotEmpty(message = "Poder no especificado")
  @Pattern(regexp = "Volador|Invisible|Visión Láser|Velocidad|Teletransportación", message = "Poder inválido")
  private String power;

  public Hero(String name, String power) {
    this.name = name;
    this.power = power;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getPower() {
    return power;
  }

  public void setPower(String power) {
    this.power = power;
  }

  public String toString() {
    return "Nombre: " + name + ", Poder: " + power;
  }
}
```

</TabItem>
</Tabs>

## Características clave {#key-features}

- **Enlace Bidireccional:**  Soporta enlace de datos bidireccional, permitiendo que los cambios en el modelo de datos actualicen la UI, y las interacciones del usuario en la UI actualicen el modelo de datos.

- **Soporte de Validación:** Integra mecanismos de validación completos que puedes personalizar y extender. Los desarrolladores pueden implementar sus propias reglas de validación o usar marcos de validación existentes como Jakarta Validation para verificar la integridad de los datos antes de actualizar el modelo.

- **Extensibilidad:** Se puede extender fácilmente para soportar diferentes tipos de componentes de UI, transformaciones de datos y escenarios de validación complejos.

- **Configuración Basada en Anotaciones:**  Utiliza anotaciones para minimizar el código repetitivo, haciendo que los enlaces entre componentes de UI y modelos de datos sean declarativos y fáciles de gestionar.

## Temas {#topics}

<DocCardList className="topics-section" />
