import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanstackDevtools } from '@tanstack/react-devtools'
import { ImagesSlider } from "../components/ui/images-slider";
import { motion } from "framer-motion";

import {
  Navbar,
  NavBody,
  NavItems,
  NavbarLogo,
  NavbarButton,
} from '../components/ui/resizable-navbar'


 const images = [
    "../../public/DELINESA-IMG/variado-pollo-morcilla.jpeg",
  ];


export const Route = createRootRoute({
  component: () => (
    <>
      <Navbar className="fixed top-0 left-0 w-full z-50 ">
        <NavBody>
          <div className="flex items-center justify-between w-full px-6 py-2">
            <NavbarLogo />
            <NavItems
              items={[
                { name: "Inicio", link: "/" },
                { name: "Productos", link: "/productos" },
                { name: "Contacto", link: "/contacto" },
              ]}
              className="flex gap-6 text-[#379818] font-semibold"
            />
            <NavbarButton
              href="/pedido"
              className="px-8 py-2 rounded-md bg-white text-[#11b034] font-bold border-2 border-[#11b034] transition duration-200 hover:bg-[#11b034] hover:text-white hover:border-[#11b034]"
              variant="primary"
            >
              Haz tu pedido
            </NavbarButton>
          </div>
        </NavBody>
      </Navbar>
        <Outlet />
      <ImagesSlider className="h-[40rem]" images={images}>
      <motion.div
        initial={{
          opacity: 0,
          y: -80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="z-50 flex flex-col justify-center items-center"
      >
        <motion.p className="font-bold text-xl md:text-6xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 py-4">
          DELINESA
        </motion.p>
      </motion.div>
    </ImagesSlider>
      <TanstackDevtools
        config={{
          position: 'bottom-left',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  ),
})
