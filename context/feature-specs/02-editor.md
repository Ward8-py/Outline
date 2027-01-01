 we need the base chrome components that frame every editor screen - the top navbar and the left navbar shell. these will be reused and extended in every chapter that follows.

 ### Editor Navbar

 create `componenets/editor/editor-navbar.tsx`

 requirements:

 -fixed-height navbar
 -left , center and right sections
 -left section contains sidebar toggle button
 -use `PanelLeftOpen` / `PanelLeftClose` icons based on sidebar state
 -right section stays empty for now
 -dark background with subtle bottome border



### project sidebar

create `components/editor/project-sidebar.tsx`

requirements:
-sidebar should float above the editor canvas
-opening it should not push page content
-slides in from the left
-accept `isOpen` prop
-header with `Projects` title + close button
-shadcn `tabs`:
-my projects
-shared
-both tabs show empty placeholder state
-full width `new project` button at the bottom with `plus` icon
 ### Dialog pattern

 use the existing color tokens from `global.css` for dialog styling

 support:
 -title
 -description
 -footer actions

 do not build actual dialogs yet

 ### check when done

 -new components compile without TypeScript errors
 -no lint errors
-dialog pattern is ready for future use