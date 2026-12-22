---
id: "csdn-164060863"
title: "eclipse常用插件和eclipse rcp产品的整理"
date: "2026-08-25"
createdAt: "2026-08-25"
category: "Eclipse"
tags: []
excerpt: ""
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/164060863"
---

# 1.eclipse官方插件
## 1.nebula
> Eclipse Nebula is a place where different Eclipse-Projects and Independent developers collaborate on building Custom SWT widgets and reuseable UI-Components useable in UI-Applications built using SWT, JFace and RAP.

|main page|update site|source page|
|---------|-------------|-----------|
|https://projects.eclipse.org/projects/technology.nebula|https://download.eclipse.org/nebula/updates/release/|https://github.com/EclipseNebula/nebula|

[original update site](https://download.eclipse.org/justj/?file=nebula/updates/release/3.4.0)

## 2.gef-classic
> The Eclipse Graphical Editing Framework™ (GEF) provides Eclipse-integrated end-user tools in terms of a Graphviz authoring (DOT editor, DOT Graph view) and a word cloud rendering environment (Tag Cloud view), as well as framework components (Common, Geometry, FX, MVC, Graph, Layout, Zest, DOT, and Cloudio) to create rich graphical Java client applications, Eclipse-integrated or standalone.

> For detailed information about how to get started, consider the GitHub README.

>The GEF classic components components Draw2d, GEF (MVC), and Zest are enhanced at https://github.com/eclipse/gef-classic. They are still an integral part of the Eclipse ecosystem and will be included in the simultaneous release. Contributions by the community are welcomed.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/tools.gef|https://download.eclipse.org/tools/gef/classic/release|https://github.com/eclipse-gef/gef-classic|

## 3.emf
> Eclipse Modeling Framework

>The EMF project is a modeling framework and code generation facility for building tools and other applications based on a structured data model. From a model specification described in XMI, EMF provides tools and runtime support to produce a set of Java classes for the model, along with a set of adapter classes that enable viewing and command-based editing of the model, as well as a basic editor.

>EMF Core is a common standard for data models upon which many technologies and frameworks are built. Please see the top-level Modeling project provides a comprehensive overview.

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/emf/|https://download.eclipse.org/modeling/emf/emf/builds/release/index.html|https://github.com/eclipse-emf/org.eclipse.emf|

## 4.gmf
> Graphical Modeling Framework (GMF)
> The Eclipse GMF Runtime is an industry proven application framework for creating graphical editors using Eclipse EMF and Eclipse GEF.

>The GMF Runtime provides many features that one would have to code by hand if using EMF and GMF directly.

>A set of reusable components for graphical editors, such as printing, image export, actions and toolbars and much more.
>A standardized model to describe diagram elements, which separates between the semantic (domain) and notation (diagram) elements.
>A command infrastructure that bridges the different command frameworks used by EMF and GEF.
>An extensible framework that allows graphical editors to be open and extendible.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/modeling.gmf-runtime|https://download.eclipse.org/modeling/gmp/gmf-runtime/updates/releases|https://github.com/eclipse-gmf-runtime/gmf-runtime|

## 5.eef
> Extended Editing Framework (EEF)
> The Eclipse Extended Editing Framework is a presentation framework for the Eclipse Modeling Framework. It allows user to create rich user interfaces to edit EMF models.

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/eef/|https://download.eclipse.org/modeling/emft/eef/updates/releases/|https://github.com/eclipse-eef/org.eclipse.eef|

## 6.elk
> Eclipse Layout Kernel
>Visual languages are popular for visualizing concepts and systems. However, just being graphical in nature does not automatically make a diagram easy to understand. Its usefulness much rather depends on the placement of its elements, that is: on its layout. Getting the layout right is labour intensive and time consuming and can be made a lot easier by making algorithms do the work. The Eclipse Layout Kernel™ (ELK) provides such layout algorithms, as well as an infrastructure to connect them to diagram editors.

>ELK consists of two parts:
> - The kernel provides the basic infrastructure that connects editors with layout algorithms. Part of that is the ElkGraph, a data structure used to pass diagrams to the layout algorithms and receive the layout information computed by the algorithms.
> - The actual layout algorithms. Different layout algorithms specialize in different kinds of diagrams and layout problems.

>To use ELK, a developer usually only has to provide a transformation that produces an ElkGraph and applies the computed layout results back to his editor.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/modeling.elk|https://download.eclipse.org/elk/updates/releases/|https://github.com/eclipse-elk/elk|

## 7.Xtext
> Eclipse Xtext™ is a framework for development of programming languages and domain specific languages. It covers all aspects of a complete language infrastructure, from parsers, over linker, compiler or interpreter to fully-blown top-notch Eclipse IDE integration. It comes with good defaults for all these aspects and at the same time every single aspect can be tailored to your needs.

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/Xtext/index.html|https://download.eclipse.org/modeling/tmf/xtext/updates/releases/|https://github.com/eclipse-xtext/xtext|

## 8.xtend
> Xtend is a flexible and expressive dialect of Java, which compiles into readable Java 8 compatible source code. You can use any existing Java library seamlessly. The compiled output is readable and pretty-printed, and tends to run as fast as the equivalent handwritten Java code.

>Get productive and write beautiful code with powerful macros, lambdas, operator overloading and many more modern language features.

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/Xtext/xtend/|https://download.eclipse.org/modeling/tmf/xtext/updates/releases/|https://github.com/eclipse-xtext/xtext|

## 9.thym(archived)
>Mobile applications are no longer optional but they're an imperative. The first issue faced by developers and organizations when developing mobile applications is that there are competing mobile application ecosystems to develop for. Not only they need to be competent on these platforms, API sets, programming languages and tools but also they need versions optimized for phone, tablet smart TV, smart watch and smart glasses etc..

>Hybrid Mobile development platforms provide a way to take advantage of using web technologies (HTML5, CSS3 and JavaScript) and release on multiple platforms. They allow application developers to leverage native platform features without the need to learn about each platform in great detail. Hybrid Mobile application development frameworks do a great job at providing a native container that abstracts developers from the platform details. Apache Cordova is the most popular and commonly used hybrid mobile development framework today. In addition to abstraction from native platform, it also provides a powerful feature set a very strong plugin ecosystem, and a healthy open source ecosystem to mobile developers.

>However, the development of tools that span multiple mobile platforms is challenging because of the multiple languages, build processes, fast changing requirements and APIs that needs to be covered by the tools.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/tools.thym|https://archive.eclipse.org/thym/releases/|https://archive.eclipse.org/archived_projects/thym.tgz|

## 10.orbit
>The Eclipse Orbit project provides a repository of bundled versions of third party libraries that are approved for use in one or more Eclipse projects. The repository maintains current and old versions of such libraries to facilitate current builds as well as the rebuilding of historical output. The contents of Orbit are available in several different forms (e.g., Update Site, download archives, ...). As the Eclipse tooling evolves, developers will be able to easily obtain and add supplied bundles to their workspace or target platform.

>One of the key issues with bundling third-party libraries is the inconsistency in naming, versioning and form of the resultant bundles. Orbit eliminates duplicated work and bundle naming, structuring and versioning variations but focusing the bundling effort in one project.

>Crucially, no development is carried out in this project. Teams proposing the use of a third party library for the first time are able to work with the community developed here and other potential users of the library to derive an appropriate selection and packaging of the function they need. For example, a team may start out with "a need for Jetty". As we have seen, systems like Jetty often include several JARs and a wide variety of infrastructure pieces (e.g., Apache Commons Logging). In some cases this additional function is not needed for the project's use, is already approved and available or has special packaging needs. Through this project the teams needing function arrive at a mutually agreeable form of the required function.

>It is important to note that committers on Orbit are not responsible for doing the packaging work. That responsibility remains with the teams seeking to use the requested library. In short, don't open a bug report requesting that "someone bundle Jetty version X". Open one offering to bundle Jetty version X. Orbit acts as a hub or focal point for people with needs related to third party libraries and those with related technical expertise.

>The bundled libraries are retained and made available within the project in various ways (e.g., download zip, update site, ...) for use in the projects that have received the appropriate approvals. Note teams seeking to use a library must still follow the IP process. For example, the current process calls or all third party code use to be cleared by the Foundation. So even if a library is approved by the Foundation for use by all projects, project teams must still fill out a Contribution Questionnaire (CQ) and notify the Foundation of their intentions to use a library. (There is a "reuse from Orbit" option, that makes the submission simpler than starting from scratch). This allows the library use to be tracked and facilitates version synchronization (e.g., stepping up to new releases) as well as notification of issues found with approved and previously distributed libraries.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/tools.orbit|https://download.eclipse.org/tools/orbit/simrel/orbit-aggregation/release|https://github.com/eclipse-orbit/orbit-simrel|

## 11.swtchart
>Eclipse SWTChart™ allows to create different types of charts. The API is well designed and allows to create Line, Bar and Scatter charts easily. Size, colors, axes, ranges and all aspects of the charts can be modified via code. So, it's easy to create customized charts. Moreover, the library already contains a data compression to show large data sets in a performant way. In addition to that, charts can be created even more easily with the SWTChart extensions. It uses the convention over configuration pattern and offers many additional improvements to scale axes of different type automatically or to select specific data ranges.

>Have a look at the gallery:
>[SWTChart Gallery](https://github.com/eclipse/swtchart/wiki/Gallery)

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/science.swtchart|https://download.eclipse.org/swtchart/releases/1.1.0/repository/|https://github.com/eclipse-swtchart/swtchart|

## 12.datatools
>The Eclipse Data Tools Platform™ provides extensible frameworks and exemplary tools, enabling a diverse set of plug-in offerings specific to particular data-centric technologies.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/tools.datatools|https://download.eclipse.org/datatools/updates/release|https://github.com/eclipse-datatools/datatools|

## 13.sirius
> Sirius is an Eclipse project which allows you to easily create your own graphical modeling workbench by leveraging the Eclipse Modeling technologies, including EMF and GMF.

>Sirius has been created by Obeo and Thales to provide a generic workbench for model-based architecture engineering that could be easily tailored to fit specific needs.

>Based on a viewpoint approach, Sirius makes it possible to equip teams who have to deal with complex architectures on specific domains.

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/sirius/|https://download.eclipse.org/sirius/updates/releases/7.6.0/2025-09|https://github.com/eclipse-sirius/sirius-desktop|

## 14.PDT
> Eclipse PHP Development Tools

> The PHP IDE project delivers a PHP Integrated Development Environment framework for the Eclipse platform. This project encompasses the development components necessary to develop PHP-based Web Applications and facilitates extensibility. It leverages the existing Web Tools Project in providing developers with PHP capabilities.

|main page|update site|source page|
|---------|-----------|---------|
|https://eclipse.dev/pdt/|https://download.eclipse.org/tools/pdt/updates/latest/|https://github.com/eclipse-pdt/pdt|

## 15.swtbot
>Eclipse SWTBot™ is a Java based UI/functional testing tool for testing SWT and Eclipse based applications. SWTBot provides APIs that are simple to read and write. The APIs also hide the complexities involved with SWT and Eclipse. This makes it suitable for UI/functional testing by everyone, not just Eclipse developers. SWTBot also provides its own set of assertions that are useful for SWT. You can also use your own assertion framework with SWTBot. SWTBot can record and playback tests and integrates with Eclipse, and build technologies (Tycho, Ant) to make it easy to use in Continuous Integration.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/technology.swtbot|https://download.eclipse.org/technology/swtbot/releases/latest/|https://github.com/eclipse-swtbot/org.eclipse.swtbot|

## 16.sphinx(archived)
> Eclipse Sphinx™ provides a modeling tool platform for Eclipse that eases the development of IDE-like tool support for modeling languages used in software and systems development.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/automotive.sphinx|https://download.eclipse.org/sphinx/updates/release/0.13.1/|https://gitlab.eclipse.org/eclipse/sphinx|

## 17.acceleo
>Generate anything from any EMF model
>Acceleo is the result of several man-years of R&D started in the French company Obeo.
>Junction between the OMG MTL standard, its team's experience with industrial code generation and the latest research advances into the M2T field, it offers outstanding advantages : High ability to customize, Interoperability, Easy kick off, and much more!

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/acceleo/|https://download.eclipse.org/acceleo/updates/releases/latest/|https://github.com/eclipse-acceleo/acceleo|

## 18.viatra
>The Eclipse VIATRA framework is a model and data transformation tool that helps move information back and forth in the most efficient way. The platform focuses specifically on event-driven and reactive transformations, which happen on-the-fly as the models change.

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/viatra/|http://download.eclipse.org/viatra/updates/release/latest|https://github.com/eclipse-viatra/org.eclipse.viatra|

## 19.UML2
> Eclipse UML2 is an EMF-based implementation of the UML™ 2.x metamodel for the Eclipse platform.
>(Historically this project has often been referred to as MDT UML2.)

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/modeling.uml2|https://download.eclipse.org/modeling/mdt/uml2/builds/release/latest|https://github.com/eclipse-uml2/uml2|
## 20.mtj(archived)
>Eclipse Mobile Tools for Java™    
>Eclipse Mobile Tools for Java™ project creates tools and frameworks to extend the Eclipse platform to support embedded and mobile device Java application development.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/tools.mtj|-|https://gitlab.eclipse.org/eclipse/mtj/org.eclipse.mtj|

## 21.cdt
>Eclipse CDT (C/C++ Development Tooling)    

>The Eclipse CDT™ Project provides a fully functional C and C++ Integrated Development Environment based on the Eclipse platform. Features include: support for project creation and managed build for various toolchains, standard make build, source navigation, various source knowledge tools, such as type hierarchy, call graph, include browser, macro definition browser, code editor with syntax highlighting, folding and hyperlink navigation, source code refactoring and code generation, visual debugging tools, including memory, registers, and disassembly viewers.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/tools.cdt|https://download.eclipse.org/tools/cdt/releases/latest/|https://github.com/eclipse-cdt/cdt|

## 22.cdt-lsp
>Eclipse CDT LSP - LSP based C/C++ Editor

>Target audience CDT users who want to use a language server based C/C++ Editor which supports newer C/C++ standards and Eclipse plugin developers who want to use/develop a LSP based C/C++ Editor. The editor in this Eclipse feature is backed by the LLVM clangd C/C++ language server.

>This plugin is based on the LSP4E and TM4E Eclipse projects. The editor is based on the ExtensionBasedTextEditor in Eclipse.

|main page|update site|source page|
|---------|-----------|-----------|
|-|https://download.eclipse.org/tools/cdt/releases/cdt-lsp-latest|https://github.com/eclipse-cdt/cdt-lsp|

## 23.jdt
> Eclipse JDT (Java development tools)

> The Eclipse JDT™ project provides the tool plug-ins that implement a Java IDE supporting the development of any Java application, including Eclipse plug-ins. It adds a Java project nature and Java perspective to the Eclipse Workbench as well as a number of views, editors, wizards, builders, and code merging and refactoring tools. The JDT project allows Eclipse to be a development environment for itself.

|main page|update site|source page|
|---------|-----------|-----------|
|https://projects.eclipse.org/projects/eclipse.jdt|https://download.eclipse.org/jdt/updates/4.41-P-builds/P20260811-1613/|https://github.com/eclipse-jdt/eclipse.jdt.ui|

## 24.swt
>SWT: The Standard Widget Toolkit

>SWT is an open source widget toolkit for Java designed to provide efficient, portable access to the user-interface facilities of the operating systems on which it is implemented.

> [SWT Snippets](https://eclipse.dev/eclipse/swt/snippets/index.html)

> [SWT Examples](https://eclipse.dev/eclipse/swt/examples.html)

|main page|update site|source page|
|---------|-----------|-----------|
|https://eclipse.dev/eclipse/swt/|https://download.eclipse.org/eclipse/downloads/drops4/R-4.40-202606010713/swt-4.40-win32-win32-x86_64.zip|https://github.com/eclipse-platform/eclipse.platform.swt|

## 25.jetty
>Eclipse Jetty provides a highly scalable and memory-efficient web server and servlet container, supporting many protocols such as HTTP/3,2,1 and WebSocket. Furthermore, the project offers integrations with many other technologies, such as OSGi, JMX, JNDI, JAAS, etc. These components are open source and are freely available for commercial use and distribution under both the EPL2 and Apache2 licenses.

|main page|update site|download page|source page|
|---------|-----------|-----------|--------|
|https://jetty.org/|https://download.eclipse.org/jetty/updates/jetty-bundles-9.x/|https://repo1.maven.org/maven2/org/eclipse/jetty/jetty-home/12.1.12/|https://github.com/jetty/jetty.project|

## 26.Mylyn
>Eclipse Mylyn™ is a Task-Focused Interface for Eclipse that reduces information overload and makes multi-tasking easy. The mission of the Mylyn project is to provide:

> -  Frameworks and APIs for Eclipse-based task and Application Lifecycle Management (ALM)
> - Exemplary tools for task-focused programming within the Eclipse IDE.
> - Reference implementations for open source ALM tools used by the Eclipse community and for open ALM standards such as OSLC

|main page|update site|source page|
|---------|-----------|--------|
|https://projects.eclipse.org/projects/tools.mylyn|https://download.eclipse.org/mylyn/updates/release/index.html|https://github.com/eclipse-mylyn|

##  27.EMF Client Platform
> The Eclipse EMF Client Platform is a framework for building EMF-based client applications. The goal is to provide reusable, adaptable and extensible UI components to develop applications based on a given EMF model. All components can be used stand-alone and be embedded into your own application. To get started, ECP provides a demo application, which integrates all provided components. This demo application allows you to get started by only providing your EMF model. 
EMF Client Platform includes EMF Forms, a component to develop formbased UIs, please see here.

|main page|update site|target site|source page|
|---------|-----------|---------|------|
|https://projects.eclipse.org/projects/modeling.ecp|http://download.eclipse.org/ecp/releases/releases_127/|https://download.eclipse.org/ecp/releases/releases_target_127/|https://github.com/eclipse-ecp/org.eclipse.emf.ecp.core|

## 28.Ecore Tools
>The Eclipse Ecore Tools component provides a complete environment to create, edit and maintain Ecore models. This component eases handling of Ecore models with a Graphical Ecore Editor and bridges to other existing Ecore tools (Validation, Search, Compare, Emfatic, generators...). The Graphical Ecore Editor implements multi-diagram support, a custom tabbed properties view, validation feedbacks, refactoring capabilities...


|main page|update site|source page|
|---------|-----------|---------|
|https://eclipse.dev/ecoretools/|https://download.eclipse.org/ecoretools/updates/releases/3.6.0/2025-09/|https://github.com/eclipse-ecoretools/ecoretools|

## 29.WindowBuilder
>Eclipse WindowBuilder™ is composed of Eclipse SWT Designer and Eclipse Swing Designer and makes it very easy to create Java GUI applications without spending a lot of time writing code. Use the WYSIWYG visual designer and layout tools to create simple forms to complex windows; the Java code will be generated for you. Easily add controls using drag-and-drop, add event handlers to your controls, change various properties of controls using a property editor, internationalize your app and much more.

|main page|update site|source page|
|---------|-----------|---------|
|https://eclipse.dev/windowbuilder/|https://download.eclipse.org/windowbuilder/updates/release/latest|https://github.com/eclipse-windowbuilder/windowbuilder|

## 30.TM4E 
>Eclipse TM4E - TextMate support in the Eclipse IDE

> Eclipse TM4E™ includes the necessary code to easily set up syntax highlighting for a wide diversity of languages in the Eclipse IDE, by reusing TextMate grammars.
>The default integration is to provide features into the Platform's Generic and Extensible editor, but some code may be used as API to let integration be done with other Eclipse-based editors.
>A piece of the project would be a plain Java (non Eclipse IDE specific) API to easily manipulate TextMate grammars. This API will be used by the Eclipse IDE integration, but might be useful in some other plain Java use-cases. Hence, although it’s not the main goal, some care will be taken in order to keep this part independent of Eclipse IDE and working in a Java environment.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.tm4e|https://download.eclipse.org/tm4e/releases/latest/|https://github.com/eclipse-tm4e/tm4e|

## 31.LSP4J
>Eclipse LSP4J™ is a Java implementation of VSCode's language server protocol and debug adapter protocol intended to be consumed by tools and language servers and debug adapters implemented in Java.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.lsp4j|https://download.eclipse.org/lsp4j/updates/releases/1.0.0/|https://github.com/eclipse-lsp4j/lsp4j|

## 32.LSP4E
>The project includes the necessary code to integrate any language server (conforming to the Language Server Protocol specification) or Debug Adapter (conforming to the Debug Adapter Protocol) in the Eclipse IDE: it orchestrates the requests to the language servers or debug adapters and presents the response in the usual IDE metaphors so users can manipulate them. The default integration is to provide features into the Platform's Generic and Extensible editor, but some code may be used as API to let integration be done with other Eclipse-based editors. It's build on top of Eclipse LSP4J.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.lsp4e|https://download.eclipse.org/lsp4e/releases/latest/|https://github.com/eclipse-lsp4e/lsp4e|

## 33.EGit
> Eclipse EGit™ is the Git integration for Eclipse. Git is a distributed SCM, which means every developer has a full copy of all history of every revision of the code, making queries against the history very fast and versatile. The EGit project is implementing Eclipse tooling for the JGit Java implementation of Git.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.egit|https://download.eclipse.org/egit/updates/|https://github.com/eclipse-egit/egit|

## 34.Linux Tools
>The Eclipse Linux Tools project aims to bring a full-featured C and C++ IDE to Linux developers. We build on the source editing and debugging features of the CDT and integrate popular native development tools such as the Valgrind, Kernel Perf, RPM, SystemTap, GCov, GProf, etc. Current projects include an RPM .spec editor, a Valgrind heap usage analysis tool, and Kernel Perf call profiling tools. The project also provides a place for Linux distributions to collaboratively overcome issues surrounding distribution packaging of Eclipse technology. The project produces both best practices and tools related to packaging. 

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/tools.linuxtools|https://download.eclipse.org/linuxtools/update/|https://github.com/eclipse-linuxtools/org.eclipse.linuxtools|

## 35.Wild Web Developer
>Eclipse Wild Web Developer™ integrates existing artifacts like TextMate grammars and Language Servers to provide a rich development experience to Web developers using typical programming languages for the Web (CSS, HTML, JSon, JavaScript, TypeScript...).
>Eclipse Wild Web Developer is about integrating existing technologies for those languages more than creating more specific language smartness.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/tools.wildwebdeveloper|https://download.eclipse.org/wildwebdeveloper/releases/latest/|https://github.com/eclipse-wildwebdeveloper/wildwebdeveloper|

## 36.Babel
>Eclipse Babel is a set of tools to make the job of globalizing Eclipse projects easier. We also want to provide ways for people world wide, who are interested, to contribute translations in their language of choice.
>The project includes tools and activities that are needed to adapt the Eclipse deliverables to properly run in multiple locales and to translate selected Eclipse projects into multiple different languages (French, Japanese, German, etc). The project could eventually include tools to aid in the following areas: Enablement testing (E.g. can the software run in different language environments and handle multiple scripts, etc.), translatability testing (is it ready for translation?), preparation for translation (preparation of resource bundles), Translation testing (Is the translation acceptable?), and more.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.babel|https://archive.eclipse.org/technology/babel/update-site/R0.20.0/2022-12/|https://github.com/eclipse-babel/plugins|

## 37.PDE
>The Eclipse PDE™ (Plug-in Development Environment) provides tools to create, develop, test, debug, build and deploy Eclipse plug-ins, fragments, features, update sites and RCP products.

>PDE also provides comprehensive OSGi tooling, which makes it an ideal environment for component programming, not just Eclipse plug-in development.
>PDE is built atop the Platform and JDT, and ships as part of the Eclipse SDK.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/eclipse.pde|-|https://github.com/eclipse-pde/eclipse.pde|

## 38.LemMinX
> LemMinX provides an implementation of the LSP for XML, written in Java, and based on the Eclipse LSP4J framework.

>It implements most of the language server protocol features to provide XML editing support while also exposing extension points for 3rd party adopters to provide custom features via a plugin system. 

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.lemminx|https://download.eclipse.org/lemminx/releases/|https://github.com/eclipse-lemminx/lemminx|

## 39.Tycho
>Eclipse Tycho™ is a manifest-first way to build

> - Eclipse Platform plug-ins/OSGi bundles
> - Eclipse Platform Features
> - Eclipse Update sites/p2 repositories
> - Eclipse RCP applications
>with Maven.

|main page|doc site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/technology.tycho|https://tycho.eclipseprojects.io/doc/latest/|https://github.com/eclipse-tycho/tycho|


## 41.RAP
>Eclipse Remote Application Platform

>The Eclipse Remote Application Platform™ (RAP) is a comprehensive framework for building modular business applications that are accessible across diverse client types, including web browsers, rich desktop clients, and mobile devices. With its robust, cross-platform widget toolkit based on the widely adopted SWT API, RAP empowers developers to create feature-rich applications entirely in Java, enabling seamless code reuse across multiple platforms.
>RAP applications run centrally on a server, communicating efficiently with clients via HTTP. This architecture allows for deployment on any servlet container, ensuring flexibility and scalability. Furthermore, RAP’s seamless integration with the OSGi framework enables modular application design, with components interacting through the powerful OSGi service model.

|main page|update site|source page|
|---------|-----------|---------|
|https://projects.eclipse.org/projects/rt.rap|https://download.eclipse.org/rt/rap/4.7/|https://github.com/eclipse-rap/org.eclipse.rap|


# 2.eclipse官方rcp
## 1.eclipse sdk
>Aggregator repo for Eclipse SDK builds

>This repo is used to build the Eclipse SDK which contains the framework for Eclipse based applications, the Java® development tools (JDT™) and the Plug-in Development Environment (PDE™). To clone it, it is recommended to use one of the URLs found on this website:

|main page|update site|download page|source page|
|---------|-------------|-----------|---------|
|-|https://download.eclipse.org/eclipse/updates/4.40|https://download.eclipse.org/eclipse/downloads|https://github.com/eclipse-platform/eclipse.platform.releng.aggregator/tree/master/products/eclipse-sdk|

## 2.capella
> Open Source Solution for    
> Model-Based Systems Engineering

> Eclipse Capella™ is a powerful and extensible MBSE software tool that leverages
a field-proven language and method to successfully design the architecture of complex systems.

|main page|download page|source page|
|---------|-------------|-----------|
|https://mbse-capella.org/|https://download.eclipse.org/capella/core/products/releases|https://github.com/eclipse-capella/capella|

## 3.nebula example
> NatTable Examples Application

>The NatTable Examples Application is a good starting point to get familiar with NatTable. It contains multiple examples to show the features and how to configure them.

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://eclipse.dev/nattable/examples/|https://download.eclipse.org/nattable/releases/2.6.0/repository/|https://download.eclipse.org/nattable/releases/2.6.0/|https://github.com/eclipse-nattable/nattable/tree/master/org.eclipse.nebula.widgets.nattable.examples.e4.product|

## 4.paho
>The Paho Java Client is an MQTT client library written in Java for developing applications that run on the JVM or other Java compatible platforms such as Android

>The Paho Java Client provides two APIs: MqttAsyncClient provides a fully asychronous API where completion of activities is notified via registered callbacks. MqttClient is a synchronous wrapper around MqttAsyncClient where functions appear synchronous to the application.

|main page|download page|source page|
|---------|-------------|-----------|
|https://eclipse.dev/paho/components/tool/|http://repo.eclipse.org/content/repositories/paho-releases/org/eclipse/paho/org.eclipse.paho.ui.app/1.0.0/org.eclipse.paho.ui.app-1.0.0-win32.win32.x86_64.zip|https://github.com/eclipse-paho/paho.mqtt.java|

## 5.rcptt
> Eclipse RCP Testing Tool

>Eclipse RCP Testing Tool (RCPTT) automates GUI testing of Eclipse-based applications. RCPTT is fully aware about Eclipse Platform’s internals, hiding this complexity from end users and allowing QA engineers to create highly reliable UI tests at great pace.

>[rcptt runner download page](https://download.eclipse.org/rcptt/release/2.8.1/runner/)

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://eclipse.dev/rcptt/|https://download.eclipse.org/rcptt/release/2.8.1/repository/|https://download.eclipse.org/rcptt/release/2.8.1/ide/|https://github.com/eclipse-rcptt/org.eclipse.rcptt|

## 6.Trace Compass
> Eclipse Trace Compass is an open source application to solve performance and reliability issues by reading and analyzing traces and logs of a system. Its goal is to provide views, graphs, metrics, and more to help extract useful information from traces, in a way that is more user-friendly and informative than huge text dumps.

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://eclipse.dev/tracecompass/|https://download.eclipse.org/tracecompass/releases/12.0.0/repository/|https://download.eclipse.org/tracecompass/releases/12.0.0/rcp/|https://github.com/eclipse-tracecompass/org.eclipse.tracecompass|

## 7.4diac IDE
>4diac™ IDE is an IEC 61499
>Compliant Development Environment.

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://eclipse.dev/4diac/4diac_ide/|https://download.eclipse.org/4diac/updates/latest/|https://download.eclipse.org/4diac/releases/|https://github.com/eclipse-4diac/4diac-ide|

## 8.Memory Analyzer (MAT)
>The Eclipse Memory Analyzer is a fast and feature-rich Java heap analyzer that helps you find memory leaks and reduce memory consumption.

>Use the Memory Analyzer to analyze productive heap dumps with hundreds of millions of objects, quickly calculate the retained sizes of objects, see who is preventing the Garbage Collector from collecting objects, run a report to automatically extract leak suspects.

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://eclipse.dev/mat/|https://download.eclipse.org/mat/1.17.0/update-site/|https://download.eclipse.org/mat/1.17.0/rcp/|https://github.com/eclipse-mat/mat|

## 9.oomph
> The Oomph Project is dedicated to providing extensions to the Eclipse Platform that improve the user experience.

>One of Oomph's showcase technologies is the Eclipse Installer. The installer exploits Oomph's flexible and powerful setup engine to automate the installation of applications as well as the provisioning of workspaces. For an overview of this technology in action on a very large useful example, have a look at the instructions for Provisioning the Platform SDK which creates a dedicated installation for working the source code of all projects that comprise the Eclipse Platform's SDK.

>Note that the latest version of the installer supports installing Marketplace listings.

|main page|update site|download page|source page|
|---------|-----------|---------|-----|
|https://projects.eclipse.org/projects/tools.oomph|http://download.eclipse.org/oomph/updates/release|https://download.eclipse.org/oomph/products/|https://github.com/eclipse-oomph/oomph|

## 10.justj
> JustJ provides fully-functional Java™ runtimes that can be redistributed by Eclipse Projects. The form in which these are made available is intended to make these easily consumable. As such, Java runtimes are available via p2 repositories as well as via direct packaged downloads. The sources of these Java runtimes are any and all versions approved by the Eclipse Foundation for such purposes.

|main page|update site|download page|source page|
|---------|-----------|---------|-----|
|https://eclipse.dev/justj/|https://download.eclipse.org/justj/tools/updates/nightly|https://download.eclipse.org/justj/sample-products/202501170818/|https://github.com/eclipse-justj/justj https://github.com/eclipse-justj/justj.tools| 

## 11.OSGi starter kits
>A useful collection of Equinox bundles packaged as a ready to run system. This include the framework, p2 and other frequently used service implementations.

|main page|download page|source page|
|---------|---------|-----|
|https://projects.eclipse.org/projects/eclipse.equinox|https://download.eclipse.org/equinox/|https://github.com/eclipse-platform/eclipse.platform.releng.aggregator/tree/master/products/equinox-starterkit|

## 12.eclipse-platform
>Eclipse Platform™ defines the set of frameworks and common services that collectively make up infrastructure required to support the use of Eclipse as a component model, as a Rich Client Platform (RCP) and as a comprehensive tool integration platform. These services and frameworks include a standard workbench user interface model and portable native widget toolkit, a project model for managing resources, automatic resource delta management for incremental compilers and builders, language-independent debug infrastructure, and infrastructure for distributed multi-user versioned resource management.

|main page|update site|download page|source page|
|---------|-----------|-----------|-----------|
|https://projects.eclipse.org/projects/eclipse.platform|https://download.eclipse.org/releases/|https://download.eclipse.org/eclipse/downloads/|https://github.com/eclipse-platform/eclipse.platform.releng.aggregator/tree/master/products/eclipse-platform|

## 13.eclipse-package
> The objectives of the Eclipse Packaging project™ is to create entry level downloads based on defined profiles. The project defined and created the EPP downloads of Java Developer, Java for Enterprise Developer, C/C++ Developer and others. These downloads are available from the main Eclipse download page.

>The Eclipse Packaging project works with and depends on many other key projects in the Eclipse ecosystem, including:

> - Eclipse Oomph which provides the Eclipse Installer
> - Eclipse Tycho which provides the Build infrastructure to be able to produce packages (products)
> - Eclipse IDE website where you can download the IDE from, which is maintained by the Eclipse Foundation
> - All the plug-ins that are bundled in the packages.

|main page|update site|download page|source page|
|---------|-----------|-----------|---------|
|https://projects.eclipse.org/projects/technology.packaging|https://download.eclipse.org/releases/|https://www.eclipse.org/downloads/packages/release|https://github.com/eclipse-packaging/packages|

## 14.Eclipse Project
> The Eclipse Top-Level Project provides a robust, full-featured, commercial-quality, industrial-strength platform for the development of highly-integrated tools and rich client applications.

|main page|update site|download page|source page|
|---------|-----------|--------|---------|
|https://projects.eclipse.org/projects/eclipse|https://download.eclipse.org/eclipse/updates/latest/|https://download.eclipse.org/eclipse/downloads/|https://github.com/eclipse-platform/eclipse.platform.releng.aggregator|

# 3.第三方rcp
## 1.spring-tools
> State of the art open source Spring tooling for your favorite coding environment. Provides world-class support for developing Spring-based enterprise applications, whether you prefer Visual Studio Code, Cursor, Codespaces, Eclipse, or Theia.

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://spring.io/tools#eclipse|https://cdn.spring.io/spring-tools/release/update/latest/|https://cdn.spring.io/spring-tools/release/dist/5.3.0.RELEASE/e4.40/spring-tools-for-eclipse-5.3.0.RELEASE-e4.40.0-win32.win32.x86_64.zip|https://github.com/spring-projects/spring-tools/|

## 2.dbeaver
>Universal Database Tool  
>DBeaver Community is a free, open-source database management tool recommended for personal projects. Manage and explore SQL databases like MySQL, MariaDB, PostgreSQL, SQLite, Apache Family, and more.

|main page|download page|source page|
|---------|-------------|-----------|
|https://dbeaver.io/|https://dbeaver.io/files/|https://github.com/dbeaver/dbeaver|

## 3.artop
> Artop is an infrastructure platform implementation of common base functionality for development tools that are used to design and configure AUTOSAR compliant systems and ECUs.

|main page|download page|source page|
|---------|-------------|-----------|
|https://www.autosar.org/working-groups/cross-standard/artop|https://artifacts.autosar.org/#browse/browse:artop-4.19.0|闭源|

## 4.Obeo Designer
> Obeo Designer guarantees the set up and the deployment of industrial-strength modeling workbenches created with Sirius Desktop. It includes professional services and collaborative features.

|main page|download page|source page|
|---------|-------------|-----------|
|https://www.obeosoft.com/en/products/obeo-designer|https://www.obeosoft.com/en/products/obeo-designer/download/|https://github.com/ObeoNetwork/Flow-Designer|

## 5.UMLet 
> Free UML Tool for Fast UML Diagrams
> 
>UMLet is a free, open-source UML tool with a simple user interface: draw UML diagrams fast, create sequence and activity diagrams from plain text, share via exports to eps, pdf, jpg, svg, and clipboard, and develop new, custom UML elements. UMLdiagram software

|main page|update site|download page|source page|
|---------|-----------|-------------|-----------|
|https://www.umlet.com/|https://www.umlet.com/download/umlet_15_1/umlet-eclipse-p2-15.1.zip|https://www.umlet.com/download/umlet_15_1/umlet-standalone-15.1.zip|https://github.com/umlet/umlet|

## 6.STM32CubeIDE
> Integrated Development Environment for STM32
> STM32CubeIDE is a multi-OS, C/C++ integrated development environment for STM32 code development. It helps developers minimize the time and cost required to bring an STM32‑based product to market.

>[STM32CubeIDE 开发工具详解](https://www.tup.tsinghua.edu.cn/upload/books/yz/109335-01.pdf)
>
>[STM32CubeIDE Workshop](https://github.com/ethanhuanginst/STM32CubeIDE-Workshop-2019)

|main page|download page|source page|
|---------|-------------|-----------|
|https://www.st.com/en/development-tools/stm32cubeide.html|-|闭源|

## 7.Source Insight
>Source Insight is a powerful project-oriented programming editor, code browser, and analyzer that helps you understand code, while you work and plan.

>Source Insight has built-in dynamic analysis for C/C++, C#, Java, Objective-C, and more.

|main page|download page|source page|
|---------|-------------|-----------|
|https://www.sourceinsight.com/|https://www.sourceinsight.com/trial/|闭源|

## 8.Mindstorms Designer
> By Obeo   Robotics 
>A tool for describing the choreography of a Lego Mindstorms robot: go forward, rotate, grab, release.
>Java code is generated automatically and can be uploaded on the robot to execute the described choreography.

|main page|download page|source page|
|---------|-------------|-----------|
|https://wiki.eclipse.org/Sirius/Tutorials/Mindstorms|-|https://github.com/mbats/mindstorms|

## 9.PyDev
> PyDev is a Python IDE for Eclipse, which may be used in Python, Jython and IronPython development.

> Standalone install
PyDev is available in LiClipse, which provides a hassle free (and OS-native) experience to install it.  [LiClipse main page](https://www.liclipse.com/)

|main page|update site|download page|source page|
|---------|-------------|-----------|---------|
|https://www.pydev.org/|https://www.pydev.org/update_sites/|https://www.liclipse.com/download.html|https://github.com/fabioz/Pydev|

## 10.Archi
>The Open Source modelling toolkit for creating ArchiMate models and sketches.
Used by Enterprise Architects everywhere.

|main page|download page|source page|
|---------|-----------|---------|
|https://www.archimatetool.com/|https://www.archimatetool.com/download/|https://github.com/archimatetool/archi|

## 11.openLCA
> openLCA is a free, professional Life Cycle Assessment (LCA) and footprint software with a broad range of features and many available databases, developed by GreenDelta since 2006.

|main page|download page|source page|
|---------|-----------|---------|
|https://www.openlca.org/|https://www.openlca.org/download/|https://github.com/GreenDelta/olca-app|

## 12.MyWork(archived)
>MyWork是一款个人商务工作信息的管理软件。
它集中于以最方便、最集成的方式完成日常工作中使用最多的通用功能。
目前包括工作日志记录、周计划周总结、联系人、待办事项、定时提醒等，
并包括邮件客户端、IM客户端、MindMap/UML、商务智能、娱乐等。

|main page|download page|source page|
|---------|-----------|---------|
|https://mywork.sourceforge.net/index.htm|https://sourceforge.net/projects/mywork/files/mywork/8.0/mywork80-setup.exe/download|https://sourceforge.net/projects/mywork/files/mywork/8.0/mywork80-src.zip/download|

# 4.第三方插件
## 1.Chromium SWT
> Chromium Integration for Eclipse
>Chromium Integration for Eclipse can be seamlessly integrated into the Eclipse IDE and Eclipse RCP applications. The Chromium Integration for Eclipse plugin will transform all your default SWT browser instances into a modern, constantly updated Chromium-based browser engine.

>Enjoy an up-to-date browser engine, with enhanced compatibility, security, and performance. Experience a consistent user interface across all platforms effortlessly.

>About Equo
Equo is an open-source platform that allows developers and organizations to build modern desktop applications and embedded systems, with a full-stack platform that seamlessly delivers them.

>We are the creators of Equo Chromium, the most popular and highly-performant Chromium-based browser for Eclipse applications. At Equo, we're on a mission to provide developers with a platform to build, test, secure, and distribute modern desktop and embedded applications. Our products are used by hundreds of companies, in many different industries.
[Chromium Samples](https://github.com/equodev/chromium-samples)

|main page|download page|source page|
|---------|-----------|---------|
|https://equo.dev/|https://storage.googleapis.com/equo-chromium-swt-ce/oss/mvn/index.html|https://github.com/equodev/chromium|
# 5.eclipse cloud ide
## 1.Theia IDE
> The Theia IDE is a modern, AI-native IDE for cloud and desktop built on the Theia Platform.

>The Theia Platform is a framework for building custom, AI-native tools & IDEs.

|main page|download page|source page|
|---------|-------------|-----------|
|https://theia-ide.org/|https://download.eclipse.org/theia/ide/latest/windows/|https://github.com/eclipse-theia/theia|

## 2.che
> Run your favorite IDE on Kubernetes
> Platform for providing Kubernetes-based Cloud Development Environments for Enterprise Teams

> Che is Kubernetes-native and places everything the developer needs into containers in Kube pods including dependencies, embedded containerized runtimes, a web IDE, and project code. This makes workspaces distributed, collaborative, and portable to run anywhere Kubernetes runs

|main page|download page|source page|
|---------|-------------|-----------|
|https://eclipse.dev/che/|无|https://github.com/eclipse-che/che|

## 3.Orion(archived)
> The Eclipse Orion Project's objective is to create a browser-based open tool integration platform which is entirely focused on developing for the web, in the web. Tools are written in JavaScript and run in the browser. Great care has been taken to provide a web experience for development, rather than to recreate the traditional desktop IDE experience in a browser tab.

|main page|update site|source page|
|---------|-------------|-----------|
|https://projects.eclipse.org/projects/ecd.orion|https://download.eclipse.org/orion/|https://archive.eclipse.org/archived_projects/orion.tgz|
# 6.其它
[List of Projects](https://projects.eclipse.org/)
[Archived Eclipse Projects](https://www.eclipse.org/projects/archives.php)
[Archived Eclipse Projects Downloads](https://archive.eclipse.org/)
[Archived Eclipse Epp Downloads](https://archive.eclipse.org/technology/epp/downloads/release/)
[eclipse gitlab](https://gitlab.eclipse.org/)
[eclipse rcp wiki](https://wiki.eclipse.org/Rich_Client_Platform/)
[eclipse justj udpate site](https://download.eclipse.org/justj/?file)

[vogella tycho tutorials](https://www.vogella.com/tutorials/EclipseTycho/article.html)
[vogella eclipse rcp tutorials](https://www.vogella.com/tutorials/eclipse.html)

[eclipse platform mvnrepository centre](https://mvnrepository.com/artifact/org.eclipse.platform)
[eclipse repo](https://repo.eclipse.org/)

[thirdparty eclipse icons](https://iconscout.com/icons/eclipse)
[thirdparty eclipse icons](https://github.com/kolipakakondal/eclipse-ide-icons)
[Eclipse UI Best Practices](https://github.com/eclipse-platform/ui-best-practices)
