---
id: "csdn-144450091"
title: "eclipse rcp-创建rcp-创建target"
date: "2024-12-13"
createdAt: "2024-12-13"
category: "eclipse"
tags: ["eclipse","java","ide"]
excerpt: "1.创建一个target文件，将其命名为mine-rcp.target。eclipse-platform的update site为。2.1 点击add按钮，选中software site。复制该software repository的url。选择一个合适的eclipse作为基础版本。2.2 选择一个software site。回到eclipse，点击add按钮。选择一个版本，例如我选择。2. 编辑target。2.3 使用该url。"
source: "csdn"
sourceUrl: "https://blog.csdn.net/ASDQWE09876/article/details/144450091"
---

# eclipse rcp-创建rcp-创建target
1.创建一个target文件，将其命名为mine-rcp.target

![](/assets/csdn/images/2f7bb39cca7b75582fee994e.png)

![](/assets/csdn/images/c04c4af10f024952804ad158.png)

2. 编辑target

2.1 点击add按钮，选中software site

![](/assets/csdn/images/3aac5ecc828327c27f8a8f41.png)

2.2 选择一个software site

打开浏览器。

选择一个合适的eclipse作为基础版本。进入[https://download.eclipse.org/eclipse/downloads/](https://download.eclipse.org/eclipse/downloads/)[https://download.eclipse.org/eclipse/downloads/](https://download.eclipse.org/eclipse/downloads/)

选择一个版本，例如我选择[4.32](https://download.eclipse.org/eclipse/downloads/drops4/R-4.32-202406010610/)，进入[https://download.eclipse.org/eclipse/downloads/drops4/R-4.32-202406010610/](https://download.eclipse.org/eclipse/downloads/drops4/R-4.32-202406010610/)

![](/assets/csdn/images/015e15670986f2d8a8cc3d78.png)

复制该software repository的url

|  |
| --- |
| [https://download.eclipse.org/eclipse/updates/4.32/](https://download.eclipse.org/eclipse/updates/4.32/) |

2.3 使用该url

回到eclipse，点击add按钮，勾选所需的feature，然后点击finish

![](/assets/csdn/images/d0f097b8c766a17444d585c1.png)

3.使用该url

![](/assets/csdn/images/f7c9e5b6f5aa5b7156d80e66.png)

参考：

eclipse-platform的update site为

https://download.eclipse.org/eclipse/updates/4.35-I-builds/I20241212-1800/

nebula的update site为

https://download.eclipse.org/nebula/archive/releases/3.1.1/

orbit的update site为

https://download.eclipse.org/tools/orbit/downloads/drops/R20220830213456/

gef的update site为

https://download.eclipse.org/tools/gef/classic/release/3.22.0

完成的target文件如下

```XML
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<?pde version="3.8"?>
<target name="mine-rcp">
	<locations>
		<location includeAllPlatforms="false" includeConfigurePhase="true" includeMode="planner" includeSource="true" type="InstallableUnit">
			<repository location="https://download.eclipse.org/eclipse/updates/4.34/"/>
			<unit id="org.eclipse.platform.ide" version="4.34.0.I20241120-1800"/>
			<unit id="org.eclipse.sdk.ide" version="4.34.0.I20241120-1800"/>
		</location>
		<location includeAllPlatforms="false" includeConfigurePhase="true" includeMode="planner" includeSource="true" type="InstallableUnit">
			<repository location="https://download.eclipse.org/tools/gef/classic/release/3.22.0"/>
			<unit id="org.eclipse.draw2d.feature.group" version="3.22.0.202411181923"/>
			<unit id="org.eclipse.draw2d.sdk.feature.group" version="3.22.0.202411181923"/>
		</location>
		<location includeAllPlatforms="false" includeConfigurePhase="true" includeMode="planner" includeSource="true" type="InstallableUnit">
			<repository location="https://download.eclipse.org/tools/orbit/downloads/drops/R20230531010532/repository"/>
			<unit id="org.dom4j" version="2.1.1.v20221112-0806"/>
			<unit id="org.dom4j.source" version="2.1.1.v20221112-0806"/>
		</location>
		<location includeAllPlatforms="false" includeConfigurePhase="true" includeMode="planner" includeSource="true" type="InstallableUnit">
			<repository location="https://download.eclipse.org/nebula/archive/releases/3.1.1/"/>
			<unit id="org.eclipse.nebula.cwt.feature.feature.group" version="1.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.effects.stw.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.examples.feature.feature.group" version="1.0.4.202402011804"/>
			<unit id="org.eclipse.nebula.examples.release.feature.feature.group" version="1.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.feature.feature.group" version="3.1.1.202402011804"/>
			<unit id="org.eclipse.nebula.visualization.feature.feature.group" version="2.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.badgedlabel.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.cdatetime.css.feature.feature.group" version="1.4.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.cdatetime.feature.feature.group" version="1.5.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.chips.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.compositetable.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.ctreecombo.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.floatingtext.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.fontawesome.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.formattedtext.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.gallery.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.ganttchart.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.geomap.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.grid.css.feature.feature.group" version="1.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.grid.feature.feature.group" version="1.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.led.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.nebulaslider.feature.feature.group" version="1.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.breadcrumb.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.calculator.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.checkboxgroup.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.columnbrowser.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.commons.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.dialog.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.duallist.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.header.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.heapmanager.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.horizontalspinner.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.launcher.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.logindialog.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.multichoice.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.notifier.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.panels.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.preferencewindow.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.promptsupport.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.propertytable.feature.feature.group" version="1.0.2.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.rangeslider.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.roundedtoolbar.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.starrating.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.switchbutton.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.textassist.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.tipoftheday.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.opal.titledseparator.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.oscilloscope.css.feature.feature.group" version="1.4.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.oscilloscope.feature.feature.group" version="1.4.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.paperclips.feature.feature.group" version="2.1.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.passwordrevealer.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.pgroup.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.progresscircle.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.pshelf.css.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.pshelf.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.richtext.feature.feature.group" version="1.5.1.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.roundedcheckbox.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.roundedswitch.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.segmentedbar.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.splitbutton.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.stepbar.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.tablecombo" version="1.2.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.tablecombo.css.feature.feature.group" version="1.2.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.tiles.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.treemapper.feature.feature.group" version="1.0.0.202402011804"/>
			<unit id="org.eclipse.nebula.widgets.xviewer.feature.feature.group" version="1.1.0.202402011804"/>
		</location>
	</locations>
</target>
```
