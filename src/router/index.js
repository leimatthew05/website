import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import StoryView from "../views/StoryView.vue";
import DreamCatchersView from "../views/DreamCatchersView.vue";
import ShortFilmsView from "../views/ShortFilmsView.vue";
import AnimationView from "../views/AnimationView.vue";
import LifeDrawingView from "../views/LifeDrawingView.vue";
import AboutView from "../views/AboutView.vue";
import MobileMenuView from "../views/MobileMenuView.vue";
import CompositingView from "../views/CompositingView.vue";
import VisDevView from "../views/VisDevView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/story",
    name: "story",
    component: StoryView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/dreamcatchers",
    name: "dreamcatchers",
    component: DreamCatchersView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/shortfilms",
    name: "shortfilms",
    component: ShortFilmsView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/animation",
    name: "animation",
    component: AnimationView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/lifedrawing",
    name: "lifedrawing",
    component: LifeDrawingView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/about",
    name: "about",
    component: AboutView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/mobilemenu",
    name: "mobilemenu",
    component: MobileMenuView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/compositing",
    name: "compositing",
    component: CompositingView,
    meta: { title: "Matthew Lei" },
  },
  {
    path: "/visdev",
    name: "visdev",
    component: VisDevView,
    meta: { title: "Home Page" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
    meta: { title: "Not found" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

router.afterEach((to) => {
  document.title = to.meta?.title || "Matthew Lei";
});

export default router;
