window.BENCHMARK_DATA = {
  "lastUpdate": 1797142488641,
  "repoUrl": "https://github.com/live-image-tracking-tools/napari-track-edit",
  "entries": {
    "motile_tracker benchmarks (pytest-benchmark)": [
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b3e4d48bd7820cfd4c5ea759bff0121b44932e1",
          "message": "Merge pull request #449 from funkelab/dependabot/github_actions/dependencies-5bb021c6cc\n\nBump the dependencies group with 2 updates",
          "timestamp": "2026-07-09T11:50:15-04:00",
          "tree_id": "6934d1314849e3011013eb86b24aebf91efea57b",
          "url": "https://github.com/funkelab/motile_tracker/commit/8b3e4d48bd7820cfd4c5ea759bff0121b44932e1"
        },
        "date": 1783616344339,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[small]",
            "value": 86.0943899862679,
            "unit": "iter/sec",
            "range": "stddev: 0.0074215813964221295",
            "extra": "mean: 11.615158666662259 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[small]",
            "value": 0.3249766872692525,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0771438049999915 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[small]",
            "value": 14.129389346023698,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 70.77446699997836 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[small]",
            "value": 13.708240740447948,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 72.94882100001132 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[small]",
            "value": 38.95536817245519,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 25.670402999992348 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[small]",
            "value": 22.02067966430825,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 45.4118590000121 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[small]",
            "value": 17.938107787950102,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 55.747239999959675 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[small]",
            "value": 78.73325540486424,
            "unit": "iter/sec",
            "range": "stddev: 0.0019368741738160437",
            "extra": "mean: 12.701113333340194 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[small]",
            "value": 5.577762113934787,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 179.28337199998623 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[small]",
            "value": 3.7060068222325953,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 269.832206999979 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[small]",
            "value": 4.025309455224216,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 248.42810500001633 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[small]",
            "value": 5.46830172315023,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 182.8721329999894 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[small]",
            "value": 5.882189070308852,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 170.00473600000987 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[small]",
            "value": 5.539348928523935,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 180.52663100002064 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[small]",
            "value": 5.709404923457718,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 175.14960199991947 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.255342201444282,
            "unit": "iter/sec",
            "range": "stddev: 0.21819040688361985",
            "extra": "mean: 443.39169433339976 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.2112367382488996,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.734025001000077 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 1.7490467022090845,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 571.7400219999718 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 1.685832883864892,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 593.1786060000377 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 5.087842749842765,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 196.54695499991703 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.4387737787355817,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.2790787610000507 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.39178054094247183,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.552449382999953 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 2.3689067177827923,
            "unit": "iter/sec",
            "range": "stddev: 0.002047763684195715",
            "extra": "mean: 422.135659666651 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.1297463079976066,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.707348405000062 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.023145120333509073,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 43.20565136799996 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.18289575539097436,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.467595449999976 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.22976232266400867,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.352323690000048 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.23346330625475858,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.283328357000073 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.22620325811256534,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.420802814000012 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.12414135065096278,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 8.055333656000016 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af109b8ce19723c1e199a95df8865b5b414cb6b1",
          "message": "update motile to 1.0 (#456)\n\n* update motile to 1.0\n\n* upper limit on motile (<2)",
          "timestamp": "2026-07-09T13:26:51-07:00",
          "tree_id": "2c738b95ae2c2db4265665876abc788d127e5519",
          "url": "https://github.com/funkelab/motile_tracker/commit/af109b8ce19723c1e199a95df8865b5b414cb6b1"
        },
        "date": 1783629191540,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[small]",
            "value": 83.49117339662847,
            "unit": "iter/sec",
            "range": "stddev: 0.006236869658827632",
            "extra": "mean: 11.977314000001607 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[small]",
            "value": 0.33102719639800415,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.0208998260000044 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[small]",
            "value": 14.911821182210478,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 67.06089000000759 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[small]",
            "value": 14.274412010203408,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 70.05542500000672 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[small]",
            "value": 41.82952819177797,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 23.90655700000366 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[small]",
            "value": 24.832001576533614,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 40.270616000000814 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[small]",
            "value": 19.233617655566547,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 51.99229900000546 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[small]",
            "value": 82.4761903609879,
            "unit": "iter/sec",
            "range": "stddev: 0.0016312943600020962",
            "extra": "mean: 12.124711333333002 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[small]",
            "value": 5.986464245153882,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 167.04350999999917 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[small]",
            "value": 4.044125272911353,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 247.272260999992 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[small]",
            "value": 4.597495266189062,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 217.509739999997 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[small]",
            "value": 6.165490773990343,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 162.19309000000237 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[small]",
            "value": 6.392226561577939,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 156.44001200000446 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[small]",
            "value": 6.199283814098984,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 161.30895599999917 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[small]",
            "value": 6.3525530758351625,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 157.41702399999724 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5024409017092393,
            "unit": "iter/sec",
            "range": "stddev: 0.18883199679445717",
            "extra": "mean: 399.60983666666056 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.22428354303742598,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.458641888999992 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 1.9012703647849587,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 525.9641229999943 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 1.8284291863929596,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 546.9175440000242 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 5.303788262589558,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 188.54447999999024 msec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.464546860863096,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.1526353620000123 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4139834541254052,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.415555476999998 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 2.466393323310228,
            "unit": "iter/sec",
            "range": "stddev: 0.0011787403889912465",
            "extra": "mean: 405.4503353333227 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.13532136186977986,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.389816257999996 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.022667139618650408,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 44.11672654 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.20265367394626077,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.934526872999982 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.23679146356392897,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.223125213000003 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.21970614100193292,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.5515341329999615 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.23674132864121863,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.224019548000001 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.13378196915123305,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.474848863000034 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25f0e9df98facc17d944c92901159e7c36df72ee",
          "message": "Update the benchmarks (#455)\n\n* run benchmarks base+head on same machine for fair comparison + average fast tests over multiple rounds + remove the small benchmark, only large for now\n\n* update motile to 1.0\n\n* upper limit on motile (v2)",
          "timestamp": "2026-07-24T14:07:19-07:00",
          "tree_id": "0e6e7a15feb37546cbc234f4eea1349964e7e0de",
          "url": "https://github.com/funkelab/motile_tracker/commit/25f0e9df98facc17d944c92901159e7c36df72ee"
        },
        "date": 1784927676276,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.780368749352561,
            "unit": "iter/sec",
            "range": "stddev: 0.18531539032544717",
            "extra": "mean: 359.6645230000017 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.15907837062773683,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 6.2862097220000095 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 2.287324668587119,
            "unit": "iter/sec",
            "range": "stddev: 0.008966631510129521",
            "extra": "mean: 437.19197966666457 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 1.7123675407150305,
            "unit": "iter/sec",
            "range": "stddev: 0.2104671550456624",
            "extra": "mean: 583.9867763333283 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 6.536067369442587,
            "unit": "iter/sec",
            "range": "stddev: 0.003517174927456958",
            "extra": "mean: 152.99719899999786 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5005501599365643,
            "unit": "iter/sec",
            "range": "stddev: 0.03517214329010231",
            "extra": "mean: 1.997801778999995 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4658453995608423,
            "unit": "iter/sec",
            "range": "stddev: 0.2688091268514354",
            "extra": "mean: 2.146634915666681 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 3.0471404016439076,
            "unit": "iter/sec",
            "range": "stddev: 0.006831302992689951",
            "extra": "mean: 328.17654200000374 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.1294250424438264,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.726479984999997 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.019029033949432995,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 52.55127520700003 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.22521683706470735,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.44016536700002 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.25814744707895926,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.8737551400000143 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.2662269410480112,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.756193855000049 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.23367160429254413,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.279510139999957 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.13241766040925632,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 7.551862771999993 sec\nrounds: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b99f6770180dd452affe539c7fa5f681aa60b730",
          "message": "Benchmark uses separate uvs for base vs main (#466)\n\n* make benchmark comparison use separate uvs\n\n* do all benchmarks 3 times + take the min + report mean/std in table\n\n* precommit fixes",
          "timestamp": "2026-07-27T15:15:07-07:00",
          "tree_id": "8598157a8a067b1578c03bd6ad3b8b75da3d96e6",
          "url": "https://github.com/funkelab/motile_tracker/commit/b99f6770180dd452affe539c7fa5f681aa60b730"
        },
        "date": 1785191145867,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5802037921845247,
            "unit": "iter/sec",
            "range": "stddev: 0.17427361160577526",
            "extra": "mean: 387.56628566666507 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.18375810779843166,
            "unit": "iter/sec",
            "range": "stddev: 1.3775342841300475",
            "extra": "mean: 5.441936750333336 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 1.4845460823766308,
            "unit": "iter/sec",
            "range": "stddev: 0.22135596065555477",
            "extra": "mean: 673.6065736666698 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 1.470213179587849,
            "unit": "iter/sec",
            "range": "stddev: 0.20582548886304558",
            "extra": "mean: 680.1734699999997 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 5.317385939891561,
            "unit": "iter/sec",
            "range": "stddev: 0.0033118569412281464",
            "extra": "mean: 188.06233199999647 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.46380369111015834,
            "unit": "iter/sec",
            "range": "stddev: 0.050943244353848005",
            "extra": "mean: 2.1560846089999948 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4360654125282766,
            "unit": "iter/sec",
            "range": "stddev: 0.29486139531305816",
            "extra": "mean: 2.293233930666664 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 2.426361921475708,
            "unit": "iter/sec",
            "range": "stddev: 0.00373502104588687",
            "extra": "mean: 412.1396693333376 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.14112009680192888,
            "unit": "iter/sec",
            "range": "stddev: 0.06950303626878884",
            "extra": "mean: 7.08616293966666 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.022383924970601324,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 44.674917437999966 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.1926902474819029,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.189676244999987 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.23417751853770044,
            "unit": "iter/sec",
            "range": "stddev: 0.12270870028897254",
            "extra": "mean: 4.270264738666659 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.2396212397544185,
            "unit": "iter/sec",
            "range": "stddev: 0.10112263143424209",
            "extra": "mean: 4.1732527593333275 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2311269931486551,
            "unit": "iter/sec",
            "range": "stddev: 0.12400382353632634",
            "extra": "mean: 4.326625749666657 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.1303214472985013,
            "unit": "iter/sec",
            "range": "stddev: 0.2796366522738499",
            "extra": "mean: 7.673334057666655 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "863efae9aaf08bd20a6b13dbe4188199298528ba",
          "message": "Merge pull request #452 from funkelab/speedup-colormap\n\nSpeedup colormap",
          "timestamp": "2026-07-29T10:53:00-04:00",
          "tree_id": "ef961442e403cc6e651926b1c330a53d06d703a3",
          "url": "https://github.com/funkelab/motile_tracker/commit/863efae9aaf08bd20a6b13dbe4188199298528ba"
        },
        "date": 1785337346623,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.555861329054773,
            "unit": "iter/sec",
            "range": "stddev: 0.16868805763606767",
            "extra": "mean: 391.2575336666748 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.21786740822682504,
            "unit": "iter/sec",
            "range": "stddev: 1.533312423617969",
            "extra": "mean: 4.58994765733333 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.0533653486017736,
            "unit": "iter/sec",
            "range": "stddev: 0.006406285840962285",
            "extra": "mean: 327.5074830000051 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 2.981179216389873,
            "unit": "iter/sec",
            "range": "stddev: 0.014536680991810496",
            "extra": "mean: 335.43773366667057 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.3538750521482,
            "unit": "iter/sec",
            "range": "stddev: 0.0004975373594065987",
            "extra": "mean: 96.58219700000359 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.4984361104320328,
            "unit": "iter/sec",
            "range": "stddev: 0.22526116356025022",
            "extra": "mean: 2.0062751856666714 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.38550489336742577,
            "unit": "iter/sec",
            "range": "stddev: 0.17032652918648847",
            "extra": "mean: 2.5940007953333484 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 5.936473171327808,
            "unit": "iter/sec",
            "range": "stddev: 0.006868508242176389",
            "extra": "mean: 168.4501843333237 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.14775435448298674,
            "unit": "iter/sec",
            "range": "stddev: 0.31620378282505085",
            "extra": "mean: 6.767990043333346 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.022107515665089627,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 45.233485985000016 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.2260177656323906,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.424430961000041 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.26153552187248846,
            "unit": "iter/sec",
            "range": "stddev: 0.19324290738367084",
            "extra": "mean: 3.8235723883333512 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.268512007057594,
            "unit": "iter/sec",
            "range": "stddev: 0.36856091649699696",
            "extra": "mean: 3.724228242000019 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.24278699878784343,
            "unit": "iter/sec",
            "range": "stddev: 0.3283054719820762",
            "extra": "mean: 4.118836696333308 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.14055007325226637,
            "unit": "iter/sec",
            "range": "stddev: 0.16554991422178206",
            "extra": "mean: 7.114902019333347 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b45a47c8220643c0532298c5aca0b636c9c6b338",
          "message": "Merge pull request #457 from funkelab/pre-commit-ci-update-config\n\n[pre-commit.ci] pre-commit autoupdate",
          "timestamp": "2026-07-29T10:54:11-04:00",
          "tree_id": "516023d82db9af983be5a93166d9899267916ca1",
          "url": "https://github.com/funkelab/motile_tracker/commit/b45a47c8220643c0532298c5aca0b636c9c6b338"
        },
        "date": 1785337428832,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6499213449463115,
            "unit": "iter/sec",
            "range": "stddev: 0.15574423912449545",
            "extra": "mean: 377.3696913333329 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.21103341111262097,
            "unit": "iter/sec",
            "range": "stddev: 1.372547012331199",
            "extra": "mean: 4.738586154333333 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.155490047488728,
            "unit": "iter/sec",
            "range": "stddev: 0.004879969497785679",
            "extra": "mean: 316.90798733332787 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.066103414339387,
            "unit": "iter/sec",
            "range": "stddev: 0.016640544504701378",
            "extra": "mean: 326.1468596666551 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.770582433138486,
            "unit": "iter/sec",
            "range": "stddev: 0.00028957098784136503",
            "extra": "mean: 92.84548966667217 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.4926212086922272,
            "unit": "iter/sec",
            "range": "stddev: 0.05039672067323379",
            "extra": "mean: 2.0299572619999915 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.3854251897706158,
            "unit": "iter/sec",
            "range": "stddev: 0.0394839948003764",
            "extra": "mean: 2.594537218999998 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.522778960660822,
            "unit": "iter/sec",
            "range": "stddev: 0.006814653001995327",
            "extra": "mean: 153.30888966666598 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.13962777022483408,
            "unit": "iter/sec",
            "range": "stddev: 0.16346477814243815",
            "extra": "mean: 7.161899086333335 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.02005753335360352,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 49.85657918999999 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.23269335434209434,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.297501330999978 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.26372833088080944,
            "unit": "iter/sec",
            "range": "stddev: 0.11136516066385047",
            "extra": "mean: 3.7917807186666814 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.25835687254376216,
            "unit": "iter/sec",
            "range": "stddev: 0.2893897868223169",
            "extra": "mean: 3.8706150533333052 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2516230381910731,
            "unit": "iter/sec",
            "range": "stddev: 0.3471009412453733",
            "extra": "mean: 3.974198893666634 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.13857151095516218,
            "unit": "iter/sec",
            "range": "stddev: 0.13707982308293143",
            "extra": "mean: 7.21649055499995 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "48103308bc88895ea2c9edff9039222838f5f68a",
          "message": "Merge pull request #464 from funkelab/fix_colliding_attributes_in_import_widget\n\nFix colliding features widges in import menu",
          "timestamp": "2026-07-29T11:17:14-04:00",
          "tree_id": "5fedd8cf7052bc695569266e87df74249dda2687",
          "url": "https://github.com/funkelab/motile_tracker/commit/48103308bc88895ea2c9edff9039222838f5f68a"
        },
        "date": 1785338821172,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.27742372762941,
            "unit": "iter/sec",
            "range": "stddev: 0.19742428794119937",
            "extra": "mean: 439.0926413333318 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.21523757580600525,
            "unit": "iter/sec",
            "range": "stddev: 1.5151917525680993",
            "extra": "mean: 4.646028911333332 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.143701464124737,
            "unit": "iter/sec",
            "range": "stddev: 0.008748488232679822",
            "extra": "mean: 318.09636233331656 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.1564904175779684,
            "unit": "iter/sec",
            "range": "stddev: 0.015177754819868362",
            "extra": "mean: 316.8075513333311 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.986020055111748,
            "unit": "iter/sec",
            "range": "stddev: 0.0009080350670616505",
            "extra": "mean: 91.02477466666414 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5899711459763478,
            "unit": "iter/sec",
            "range": "stddev: 0.09523388632729893",
            "extra": "mean: 1.694998148333326 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4088871029572519,
            "unit": "iter/sec",
            "range": "stddev: 0.041861078752342046",
            "extra": "mean: 2.4456628560000033 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.558803097839976,
            "unit": "iter/sec",
            "range": "stddev: 0.008290026955072229",
            "extra": "mean: 152.46684266666458 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.14641492425314342,
            "unit": "iter/sec",
            "range": "stddev: 0.3833789824299775",
            "extra": "mean: 6.82990484133335 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.021541761798276743,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 46.421458438 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.22564298654569356,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.43177966799999 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.2626874468895398,
            "unit": "iter/sec",
            "range": "stddev: 0.14850272087579286",
            "extra": "mean: 3.806805433000003 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.2490767696172377,
            "unit": "iter/sec",
            "range": "stddev: 0.5582789725186729",
            "extra": "mean: 4.014826439000008 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2416395068297768,
            "unit": "iter/sec",
            "range": "stddev: 0.5007877985465562",
            "extra": "mean: 4.138396130333319 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.1377240845364146,
            "unit": "iter/sec",
            "range": "stddev: 0.12984051617266024",
            "extra": "mean: 7.2608941519999535 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e85a0dd57646074d207b0bc2386b8fabe3e45037",
          "message": "make table lazy (QTableView) to fix OOM on large datasets (#461)\n\n* make table lazy (QTableView) to fix OOM on large datasets\n\n* remove unused special selection from table view\n\n* Use QStyle selected flag instead of iterating rows\n\n---------\n\nCo-authored-by: AnniekStok <anniek.stokkermans@gmail.com>\nCo-authored-by: Caroline Malin-Mayor <malinmayorc@janelia.hhmi.org>",
          "timestamp": "2026-07-29T11:11:24-07:00",
          "tree_id": "414e43ee39c59b52c56887a4fa01a1b25d31a7a7",
          "url": "https://github.com/funkelab/motile_tracker/commit/e85a0dd57646074d207b0bc2386b8fabe3e45037"
        },
        "date": 1785349224556,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5281860851209985,
            "unit": "iter/sec",
            "range": "stddev: 0.1587341178063402",
            "extra": "mean: 395.5405046666651 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.22812761143950305,
            "unit": "iter/sec",
            "range": "stddev: 1.4047125924455603",
            "extra": "mean: 4.383511464000004 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.4037364410131348,
            "unit": "iter/sec",
            "range": "stddev: 0.006527046342932577",
            "extra": "mean: 293.79478033332873 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 2.3012409168563774,
            "unit": "iter/sec",
            "range": "stddev: 0.21092738361786834",
            "extra": "mean: 434.54815733332924 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.34590267477973,
            "unit": "iter/sec",
            "range": "stddev: 0.0009807919799373994",
            "extra": "mean: 88.13754433332595 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5004266696168248,
            "unit": "iter/sec",
            "range": "stddev: 0.020748335440350246",
            "extra": "mean: 1.998294776666673 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.43711674540831896,
            "unit": "iter/sec",
            "range": "stddev: 0.05108846092548533",
            "extra": "mean: 2.287718350999986 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.779540961620329,
            "unit": "iter/sec",
            "range": "stddev: 0.005401390272355007",
            "extra": "mean: 147.50261200000145 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.14976131129068063,
            "unit": "iter/sec",
            "range": "stddev: 0.2843013636920345",
            "extra": "mean: 6.677291961333329 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.02090115998588049,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 47.84423451499998 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.25428495307426235,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.932596042 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.2895360752396501,
            "unit": "iter/sec",
            "range": "stddev: 0.09669504524185055",
            "extra": "mean: 3.4538010476666727 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.275779457510947,
            "unit": "iter/sec",
            "range": "stddev: 0.36289103084257224",
            "extra": "mean: 3.626085891333313 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2590941719921866,
            "unit": "iter/sec",
            "range": "stddev: 0.35278534394873484",
            "extra": "mean: 3.8596005163333302 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.1480490101589305,
            "unit": "iter/sec",
            "range": "stddev: 0.13230432354701793",
            "extra": "mean: 6.754519999333335 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7c186143e82debee902642db7b3eb153a05e9f7",
          "message": "Merge pull request #469 from funkelab/dependabot/github_actions/dependencies-9e9b9688a3\n\nBump the dependencies group with 3 updates",
          "timestamp": "2026-08-03T11:04:02-04:00",
          "tree_id": "2666251001c57495447516bd8c0f94adf1b02de7",
          "url": "https://github.com/funkelab/motile_tracker/commit/c7c186143e82debee902642db7b3eb153a05e9f7"
        },
        "date": 1785769859677,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.4635207270484485,
            "unit": "iter/sec",
            "range": "stddev: 0.18669631107808302",
            "extra": "mean: 405.9231119999964 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.22458141592669967,
            "unit": "iter/sec",
            "range": "stddev: 1.3719564808857305",
            "extra": "mean: 4.452728182666665 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.41971121865606,
            "unit": "iter/sec",
            "range": "stddev: 0.0054949893270443235",
            "extra": "mean: 292.422352666667 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.3161281770820277,
            "unit": "iter/sec",
            "range": "stddev: 0.011868865413654974",
            "extra": "mean: 301.556498000006 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.338411576072062,
            "unit": "iter/sec",
            "range": "stddev: 0.0005097225785094128",
            "extra": "mean: 88.19577533332297 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.4926509758733269,
            "unit": "iter/sec",
            "range": "stddev: 0.048031626577547754",
            "extra": "mean: 2.029834606999998 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.43059085075867126,
            "unit": "iter/sec",
            "range": "stddev: 0.06482650979010589",
            "extra": "mean: 2.3223902649999864 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.728528926088352,
            "unit": "iter/sec",
            "range": "stddev: 0.004967028660395058",
            "extra": "mean: 148.62089633333161 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.30128975642894207,
            "unit": "iter/sec",
            "range": "stddev: 0.0788185359138268",
            "extra": "mean: 3.3190640526666755 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.2532302145561644,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9489758429999995 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.22990989455789398,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.349530071000004 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.2807884212592801,
            "unit": "iter/sec",
            "range": "stddev: 0.06545242056863163",
            "extra": "mean: 3.561400415000018 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.2691746879441361,
            "unit": "iter/sec",
            "range": "stddev: 0.3475522563724837",
            "extra": "mean: 3.715059568333326 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2837813117149218,
            "unit": "iter/sec",
            "range": "stddev: 0.1558697629793096",
            "extra": "mean: 3.52384022033336 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.25631425559267773,
            "unit": "iter/sec",
            "range": "stddev: 0.174615515334436",
            "extra": "mean: 3.901460719333348 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9cb42698e483a271c158841f0124f19dc3841429",
          "message": "Merge pull request #425 from funkelab/fix_out_of_slice_points\n\nRestrict out of slice point display to the last non-displayed dim",
          "timestamp": "2026-08-04T10:12:27-04:00",
          "tree_id": "dd4c5c9bfa3a9be54d7196aba00eb7a551f0ded2",
          "url": "https://github.com/funkelab/motile_tracker/commit/9cb42698e483a271c158841f0124f19dc3841429"
        },
        "date": 1785853176412,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6274206416518675,
            "unit": "iter/sec",
            "range": "stddev: 0.15276365148359744",
            "extra": "mean: 380.6014096666672 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.21511300138254377,
            "unit": "iter/sec",
            "range": "stddev: 1.455226449873429",
            "extra": "mean: 4.648719480333322 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.0911721854448406,
            "unit": "iter/sec",
            "range": "stddev: 0.005039533400161906",
            "extra": "mean: 323.5018756666553 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 2.305939114600167,
            "unit": "iter/sec",
            "range": "stddev: 0.18840608910155288",
            "extra": "mean: 433.66279433331556 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.231553318511843,
            "unit": "iter/sec",
            "range": "stddev: 0.000996468585548065",
            "extra": "mean: 97.73687033333545 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5243457844613837,
            "unit": "iter/sec",
            "range": "stddev: 0.18779580596835327",
            "extra": "mean: 1.9071384373333256 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.41466454518350987,
            "unit": "iter/sec",
            "range": "stddev: 0.05773861930795923",
            "extra": "mean: 2.4115879006666696 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.135335726399482,
            "unit": "iter/sec",
            "range": "stddev: 0.006219122670454036",
            "extra": "mean: 162.99026566665967 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2882838710521809,
            "unit": "iter/sec",
            "range": "stddev: 0.06468611772529727",
            "extra": "mean: 3.4688031500000043 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.2383495770699339,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.195518248000042 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.2220046304025219,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.504410553000071 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.274801132244089,
            "unit": "iter/sec",
            "range": "stddev: 0.08679496463369453",
            "extra": "mean: 3.6389951956666664 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.2640259076541328,
            "unit": "iter/sec",
            "range": "stddev: 0.35842670860528547",
            "extra": "mean: 3.7875071006667063 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.27175285543089955,
            "unit": "iter/sec",
            "range": "stddev: 0.15207674287394224",
            "extra": "mean: 3.67981414 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.2510195257609845,
            "unit": "iter/sec",
            "range": "stddev: 0.14196347488931582",
            "extra": "mean: 3.983753841333358 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9aed13ff1928d265784f7edbb6897dc345f2ce9f",
          "message": "Merge pull request #439 from funkelab/test-speedup\n\nTest speedup",
          "timestamp": "2026-08-04T10:13:40-04:00",
          "tree_id": "01b98f86d9f773a1841d7d6f62af13a961581219",
          "url": "https://github.com/funkelab/motile_tracker/commit/9aed13ff1928d265784f7edbb6897dc345f2ce9f"
        },
        "date": 1785853324335,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.7832428632664215,
            "unit": "iter/sec",
            "range": "stddev: 0.1347581410456705",
            "extra": "mean: 359.29311566666416 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.2214866628329009,
            "unit": "iter/sec",
            "range": "stddev: 1.3619751949940853",
            "extra": "mean: 4.514944544333322 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.174731181780178,
            "unit": "iter/sec",
            "range": "stddev: 0.005007057995025103",
            "extra": "mean: 314.9872989999949 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.154385602394185,
            "unit": "iter/sec",
            "range": "stddev: 0.009630914441870643",
            "extra": "mean: 317.0189463333202 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.5785244451371,
            "unit": "iter/sec",
            "range": "stddev: 0.0011252244013182928",
            "extra": "mean: 94.53114233334266 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.47391907137375094,
            "unit": "iter/sec",
            "range": "stddev: 0.03120855486159729",
            "extra": "mean: 2.110064904333342 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4159812807136941,
            "unit": "iter/sec",
            "range": "stddev: 0.04641622712958973",
            "extra": "mean: 2.4039543276666486 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.154747587646847,
            "unit": "iter/sec",
            "range": "stddev: 0.003222690396401028",
            "extra": "mean: 162.47619999999566 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2907050252557328,
            "unit": "iter/sec",
            "range": "stddev: 0.10260349320046236",
            "extra": "mean: 3.4399130153333317 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.24313824945753906,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.112886402000015 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.25312706980423105,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9505849799999737 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.275092088915297,
            "unit": "iter/sec",
            "range": "stddev: 0.19299214219136976",
            "extra": "mean: 3.635146339333327 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.292948488149156,
            "unit": "iter/sec",
            "range": "stddev: 0.07798921482920113",
            "extra": "mean: 3.413569417333349 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.28539049239773046,
            "unit": "iter/sec",
            "range": "stddev: 0.08748575652051262",
            "extra": "mean: 3.503970968333325 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.2730748031132039,
            "unit": "iter/sec",
            "range": "stddev: 0.22845635813063747",
            "extra": "mean: 3.6620002599999943 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e01d537669751a5368ea44d329a68c21f39c73e0",
          "message": "Merge pull request #433 from funkelab/feature_widget\n\nAdd a feature widget to enable/disable regionprops features",
          "timestamp": "2026-08-18T10:14:27-04:00",
          "tree_id": "faf1a38526da5a125c7d7342d215c9a28065c6cb",
          "url": "https://github.com/funkelab/motile_tracker/commit/e01d537669751a5368ea44d329a68c21f39c73e0"
        },
        "date": 1787062861934,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.1321377340654455,
            "unit": "iter/sec",
            "range": "stddev: 0.1361659228656029",
            "extra": "mean: 319.27076166667234 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.2477566177136673,
            "unit": "iter/sec",
            "range": "stddev: 1.300093860153233",
            "extra": "mean: 4.0362191299999965 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.7434770473971284,
            "unit": "iter/sec",
            "range": "stddev: 0.0012918440846228943",
            "extra": "mean: 267.1313293333289 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.6310633885398964,
            "unit": "iter/sec",
            "range": "stddev: 0.012401551472657214",
            "extra": "mean: 275.4014163333333 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 12.422501036791589,
            "unit": "iter/sec",
            "range": "stddev: 0.0012679175920542207",
            "extra": "mean: 80.4990876666712 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5099146076193579,
            "unit": "iter/sec",
            "range": "stddev: 0.012520058458925025",
            "extra": "mean: 1.961112674666661 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4504368928410419,
            "unit": "iter/sec",
            "range": "stddev: 0.010374372131089967",
            "extra": "mean: 2.2200668193333306 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 8.71171632630544,
            "unit": "iter/sec",
            "range": "stddev: 0.006548009100444242",
            "extra": "mean: 114.7879433333306 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.32134022025480236,
            "unit": "iter/sec",
            "range": "stddev: 0.031344239629398744",
            "extra": "mean: 3.1119664983333357 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.28439597184332444,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.5162242050000145 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.28438068104798137,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.516413268000008 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.3022092887051622,
            "unit": "iter/sec",
            "range": "stddev: 0.22290959357977058",
            "extra": "mean: 3.3089651356666536 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.3184372149023634,
            "unit": "iter/sec",
            "range": "stddev: 0.06544951811923959",
            "extra": "mean: 3.1403364720000204 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.31456116356429575,
            "unit": "iter/sec",
            "range": "stddev: 0.09542242562262984",
            "extra": "mean: 3.179031984333316 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.31153571718917633,
            "unit": "iter/sec",
            "range": "stddev: 0.10544765387093893",
            "extra": "mean: 3.2099048193333224 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0270d1202a8aca70c9e824b7f6c3da0bcda44bee",
          "message": "Merge pull request #470 from funkelab/pre-commit-ci-update-config\n\n[pre-commit.ci] pre-commit autoupdate",
          "timestamp": "2026-08-18T10:19:43-04:00",
          "tree_id": "9734238646a4c1e5dbbf755b0ea5e63c663f50a8",
          "url": "https://github.com/funkelab/motile_tracker/commit/0270d1202a8aca70c9e824b7f6c3da0bcda44bee"
        },
        "date": 1787063191113,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.7995007866742108,
            "unit": "iter/sec",
            "range": "stddev: 0.13305847821507225",
            "extra": "mean: 357.2065436666634 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.2235510759890194,
            "unit": "iter/sec",
            "range": "stddev: 1.4043364975892678",
            "extra": "mean: 4.473250668000001 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.2035964752955097,
            "unit": "iter/sec",
            "range": "stddev: 0.005338598359229355",
            "extra": "mean: 312.14917600000075 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.1081870295971123,
            "unit": "iter/sec",
            "range": "stddev: 0.01311813990366593",
            "extra": "mean: 321.7309609999954 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.731793255180351,
            "unit": "iter/sec",
            "range": "stddev: 0.0008747098974232918",
            "extra": "mean: 93.18107199999304 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.4849802198982449,
            "unit": "iter/sec",
            "range": "stddev: 0.020727917212129424",
            "extra": "mean: 2.0619397636666768 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.42668041346760693,
            "unit": "iter/sec",
            "range": "stddev: 0.045155485997733155",
            "extra": "mean: 2.3436744889999943 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.271627520594818,
            "unit": "iter/sec",
            "range": "stddev: 0.004737910840642377",
            "extra": "mean: 137.52079533333963 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2984715793344491,
            "unit": "iter/sec",
            "range": "stddev: 0.09394264976479674",
            "extra": "mean: 3.3504027493333317 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.25178736308019156,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.971605197999992 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.25338395507245876,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9465798050000274 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.2760667284643879,
            "unit": "iter/sec",
            "range": "stddev: 0.1729509044244267",
            "extra": "mean: 3.622312639999999 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.29352072472338114,
            "unit": "iter/sec",
            "range": "stddev: 0.15154890971187152",
            "extra": "mean: 3.4069144553333217 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2831986891802031,
            "unit": "iter/sec",
            "range": "stddev: 0.13407331641771605",
            "extra": "mean: 3.53108979033334 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.2653595420993461,
            "unit": "iter/sec",
            "range": "stddev: 0.15969487252119027",
            "extra": "mean: 3.7684719836666623 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "59f1de460933a3f234d3c6aeb6bba57e607acbbe",
          "message": "Merge pull request #473 from funkelab/fix_giant_point_bug\n\nFix increasing point size bug",
          "timestamp": "2026-08-18T10:34:44-04:00",
          "tree_id": "f9772b331ccba87ecef3ba94da60d07706849b80",
          "url": "https://github.com/funkelab/motile_tracker/commit/59f1de460933a3f234d3c6aeb6bba57e607acbbe"
        },
        "date": 1787064104584,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.715480024555085,
            "unit": "iter/sec",
            "range": "stddev: 0.14168441029008583",
            "extra": "mean: 368.2590153333365 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.22294463069994438,
            "unit": "iter/sec",
            "range": "stddev: 1.4025947151912892",
            "extra": "mean: 4.485418629999998 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.1841203519715844,
            "unit": "iter/sec",
            "range": "stddev: 0.00845287567953801",
            "extra": "mean: 314.05848066666425 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.1380053586085603,
            "unit": "iter/sec",
            "range": "stddev: 0.008454563648446737",
            "extra": "mean: 318.6737706666681 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.59477401470672,
            "unit": "iter/sec",
            "range": "stddev: 0.0009884212230130455",
            "extra": "mean: 94.38615666666313 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.4831141020209886,
            "unit": "iter/sec",
            "range": "stddev: 0.03292448808806189",
            "extra": "mean: 2.0699043886666666 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.42682740296150434,
            "unit": "iter/sec",
            "range": "stddev: 0.024026285596193672",
            "extra": "mean: 2.3428673816666596 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.387873978059864,
            "unit": "iter/sec",
            "range": "stddev: 0.0035499970530683505",
            "extra": "mean: 135.35693799999157 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.29949759793082903,
            "unit": "iter/sec",
            "range": "stddev: 0.07417704088430582",
            "extra": "mean: 3.3389249426666745 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.24891568568687863,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.017424604000013 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.25630979499746187,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9015286169999968 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.27689303686566624,
            "unit": "iter/sec",
            "range": "stddev: 0.21236328623062434",
            "extra": "mean: 3.6115028796666593 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.2894812550264845,
            "unit": "iter/sec",
            "range": "stddev: 0.08435008989184396",
            "extra": "mean: 3.45445510766668 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.2740857446092102,
            "unit": "iter/sec",
            "range": "stddev: 0.10983748083541915",
            "extra": "mean: 3.648493289666684 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.2782065260539366,
            "unit": "iter/sec",
            "range": "stddev: 0.11631910797847947",
            "extra": "mean: 3.5944519856666752 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f56af1595523464e5c4fa4624e9f151d7c579be7",
          "message": "Merge pull request #476 from funkelab/widget_cleanup\n\nClean up table and tree view widgets when their menus are closed",
          "timestamp": "2026-08-18T10:45:35-04:00",
          "tree_id": "64ed39b5edc64b35e81a67f58fdc56dd4bf5aeb4",
          "url": "https://github.com/funkelab/motile_tracker/commit/f56af1595523464e5c4fa4624e9f151d7c579be7"
        },
        "date": 1787064713283,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.695001837524302,
            "unit": "iter/sec",
            "range": "stddev: 0.11689500209493275",
            "extra": "mean: 270.6358600000082 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.28886005426417705,
            "unit": "iter/sec",
            "range": "stddev: 1.0248461289300543",
            "extra": "mean: 3.461883999666668 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 4.449375948178759,
            "unit": "iter/sec",
            "range": "stddev: 0.0035343463777436296",
            "extra": "mean: 224.75061933333032 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.0368490750502635,
            "unit": "iter/sec",
            "range": "stddev: 0.16317974978405747",
            "extra": "mean: 329.2886723333292 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 14.596028350623902,
            "unit": "iter/sec",
            "range": "stddev: 0.0006829496171565345",
            "extra": "mean: 68.5117880000045 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.6242099935900143,
            "unit": "iter/sec",
            "range": "stddev: 0.2053483909638828",
            "extra": "mean: 1.6020249759999956 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.5596710626160218,
            "unit": "iter/sec",
            "range": "stddev: 0.243838724447201",
            "extra": "mean: 1.7867638096666763 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 10.236320960334524,
            "unit": "iter/sec",
            "range": "stddev: 0.007831196426459195",
            "extra": "mean: 97.69134866667173 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.35403714723367347,
            "unit": "iter/sec",
            "range": "stddev: 0.062206862834406476",
            "extra": "mean: 2.824562359666667 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.3132511404065951,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.192326766000008 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.3814512389591949,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.621567051999989 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.33580634047270325,
            "unit": "iter/sec",
            "range": "stddev: 0.03391140268365889",
            "extra": "mean: 2.9779068453333366 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.3961085235491289,
            "unit": "iter/sec",
            "range": "stddev: 0.41405690487392854",
            "extra": "mean: 2.5245606709999797 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.3896453391274017,
            "unit": "iter/sec",
            "range": "stddev: 0.4301805786830596",
            "extra": "mean: 2.5664364476666606 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.38601776756713496,
            "unit": "iter/sec",
            "range": "stddev: 0.48077786957850815",
            "extra": "mean: 2.590554331999973 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9546021c77ceeb365e7317cfd750b6838ede95ab",
          "message": "Merge pull request #447 from funkelab/deprecate-motile-run\n\nDeprecate motile run",
          "timestamp": "2026-08-18T10:53:47-04:00",
          "tree_id": "374b781cd9180cfdbb0a36398a32afd410ceb787",
          "url": "https://github.com/funkelab/motile_tracker/commit/9546021c77ceeb365e7317cfd750b6838ede95ab"
        },
        "date": 1787065201392,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.530274760706085,
            "unit": "iter/sec",
            "range": "stddev: 0.17961037211021574",
            "extra": "mean: 395.2139963333252 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.24784734397299063,
            "unit": "iter/sec",
            "range": "stddev: 1.346353845887357",
            "extra": "mean: 4.034741643666659 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 4.077599662893552,
            "unit": "iter/sec",
            "range": "stddev: 0.01191787331070136",
            "extra": "mean: 245.24231966665866 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.809615636982913,
            "unit": "iter/sec",
            "range": "stddev: 0.02646721934198642",
            "extra": "mean: 262.4936726666647 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 13.179196480208137,
            "unit": "iter/sec",
            "range": "stddev: 0.0038898492766364498",
            "extra": "mean: 75.87715999998561 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5807435200593517,
            "unit": "iter/sec",
            "range": "stddev: 0.25158162659699557",
            "extra": "mean: 1.721930534666664 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.5178688172941073,
            "unit": "iter/sec",
            "range": "stddev: 0.2473050107635835",
            "extra": "mean: 1.9309909510000125 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 9.360434724798079,
            "unit": "iter/sec",
            "range": "stddev: 0.010659164869556537",
            "extra": "mean: 106.83264499999723 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.32060275475764666,
            "unit": "iter/sec",
            "range": "stddev: 0.12611209352233768",
            "extra": "mean: 3.119124789666671 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.2731177981313441,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.6614237770000386 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.3346703140179834,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 2.988015243999996 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.3027730030152808,
            "unit": "iter/sec",
            "range": "stddev: 0.03737525141681186",
            "extra": "mean: 3.3028043783333296 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.35642167932996394,
            "unit": "iter/sec",
            "range": "stddev: 0.3820589911180662",
            "extra": "mean: 2.8056654743333715 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.3544565440418812,
            "unit": "iter/sec",
            "range": "stddev: 0.5219281809150089",
            "extra": "mean: 2.8212203070000137 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.35553362072183725,
            "unit": "iter/sec",
            "range": "stddev: 0.5137571858190542",
            "extra": "mean: 2.8126735186666942 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfa7568c1b9e3b8237f82e8823061733973b75c8",
          "message": "0.4.0 compatibility (#481)",
          "timestamp": "2026-08-19T21:56:21-07:00",
          "tree_id": "2ef95802e18d5636155d5ec3e48433aadeca4be7",
          "url": "https://github.com/funkelab/motile_tracker/commit/cfa7568c1b9e3b8237f82e8823061733973b75c8"
        },
        "date": 1787202181957,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.7534781091074265,
            "unit": "iter/sec",
            "range": "stddev: 0.1374455330726083",
            "extra": "mean: 363.1770293333337 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.23180588958491283,
            "unit": "iter/sec",
            "range": "stddev: 1.43337037835164",
            "extra": "mean: 4.313954238999997 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.2364153969238716,
            "unit": "iter/sec",
            "range": "stddev: 0.008402825495549715",
            "extra": "mean: 308.9838223333364 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.123618634972803,
            "unit": "iter/sec",
            "range": "stddev: 0.019853945967104325",
            "extra": "mean: 320.14151433332927 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.206995417386606,
            "unit": "iter/sec",
            "range": "stddev: 0.0042550364209026185",
            "extra": "mean: 97.97202399999112 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5361355111098234,
            "unit": "iter/sec",
            "range": "stddev: 0.19763340749653585",
            "extra": "mean: 1.86520008333333 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4403477351146383,
            "unit": "iter/sec",
            "range": "stddev: 0.1736552457483544",
            "extra": "mean: 2.2709325386666612 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.311759322892978,
            "unit": "iter/sec",
            "range": "stddev: 0.005398871408881243",
            "extra": "mean: 136.7659896666756 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2970863372447139,
            "unit": "iter/sec",
            "range": "stddev: 0.07416157996530157",
            "extra": "mean: 3.3660248709999983 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.25068094759526016,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.9891344339999932 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.30056371750139416,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.3270815530000277 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.28368749338635674,
            "unit": "iter/sec",
            "range": "stddev: 0.03676810417751313",
            "extra": "mean: 3.5250055900000157 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.324011341803172,
            "unit": "iter/sec",
            "range": "stddev: 0.2856657472299455",
            "extra": "mean: 3.086311715000003 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.31901585643186403,
            "unit": "iter/sec",
            "range": "stddev: 0.3678968883376124",
            "extra": "mean: 3.1346404256666838 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.31502582561556874,
            "unit": "iter/sec",
            "range": "stddev: 0.4178884765296609",
            "extra": "mean: 3.1743429226666535 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c5858c454f3b279b99f33f001fd033769a5170af",
          "message": "Merge pull request #474 from funkelab/optimize_ortho_view_integration\n\nOptimize ortho view integration",
          "timestamp": "2026-08-20T08:18:29+02:00",
          "tree_id": "fa93681689d5292612dda323d0ee5cc68ebf29f0",
          "url": "https://github.com/funkelab/motile_tracker/commit/c5858c454f3b279b99f33f001fd033769a5170af"
        },
        "date": 1787207222040,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 1.9768626115337347,
            "unit": "iter/sec",
            "range": "stddev: 0.2455666638389296",
            "extra": "mean: 505.8520476666596 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.1846537775447289,
            "unit": "iter/sec",
            "range": "stddev: 1.8715562277745377",
            "extra": "mean: 5.415540441666669 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 2.716980865503669,
            "unit": "iter/sec",
            "range": "stddev: 0.02188211552305204",
            "extra": "mean: 368.0555916666795 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 2.710909647069364,
            "unit": "iter/sec",
            "range": "stddev: 0.00789035954463409",
            "extra": "mean: 368.8798706666792 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 9.49943223160172,
            "unit": "iter/sec",
            "range": "stddev: 0.004163749186331253",
            "extra": "mean: 105.26944933333009 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.42500908475335475,
            "unit": "iter/sec",
            "range": "stddev: 0.38973705979630296",
            "extra": "mean: 2.3528908813333467 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.3792443068289934,
            "unit": "iter/sec",
            "range": "stddev: 0.34078855360652854",
            "extra": "mean: 2.6368227076666813 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.181963129745523,
            "unit": "iter/sec",
            "range": "stddev: 0.009587195020653019",
            "extra": "mean: 161.7609130000043 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.22431466614920328,
            "unit": "iter/sec",
            "range": "stddev: 0.13505151439347787",
            "extra": "mean: 4.458023263333341 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.18923566712612458,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 5.284416068000041 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.2527192942284391,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.956959452000035 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.21776734417717847,
            "unit": "iter/sec",
            "range": "stddev: 0.04319629457650444",
            "extra": "mean: 4.592056737333337 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.25430941754931374,
            "unit": "iter/sec",
            "range": "stddev: 0.7236967216665217",
            "extra": "mean: 3.932217727666682 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.24431464976036393,
            "unit": "iter/sec",
            "range": "stddev: 0.7648656288102407",
            "extra": "mean: 4.093082428666681 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.24905003839353806,
            "unit": "iter/sec",
            "range": "stddev: 0.7721607136243802",
            "extra": "mean: 4.015257361333322 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "572524fad248d7096f9840ad471b5909d3640894",
          "message": "mask conversion UI dialog (uint64 to bool) (#462)\n\n* UI option to convert legacy uint64 masks in geff to bool upon import using tracksdata util\n\n* do boolean conversion per specified mask key\n\n* added tests + pin unreased td code + alter geff inplace\n\n* bump funtracks to get latest tracksdata fixes\n\n* remove tracksdata commit pin",
          "timestamp": "2026-08-20T09:38:52-07:00",
          "tree_id": "082561ef10c60112f96c2fba6ec52f7f4a79f317",
          "url": "https://github.com/funkelab/motile_tracker/commit/572524fad248d7096f9840ad471b5909d3640894"
        },
        "date": 1787244354282,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.428496663716689,
            "unit": "iter/sec",
            "range": "stddev: 0.1797019402363843",
            "extra": "mean: 411.77738266667063 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.21595856040809355,
            "unit": "iter/sec",
            "range": "stddev: 1.4624184706085723",
            "extra": "mean: 4.630517994333336 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.12725874732699,
            "unit": "iter/sec",
            "range": "stddev: 0.008320005336164116",
            "extra": "mean: 319.7688713333188 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.0269914710579284,
            "unit": "iter/sec",
            "range": "stddev: 0.018989562409427504",
            "extra": "mean: 330.36102333334344 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.704992289926583,
            "unit": "iter/sec",
            "range": "stddev: 0.003466025536391137",
            "extra": "mean: 93.41435966665775 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5144770382124743,
            "unit": "iter/sec",
            "range": "stddev: 0.22448726843319922",
            "extra": "mean: 1.9437213436666714 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.45713974385575995,
            "unit": "iter/sec",
            "range": "stddev: 0.23545591677896321",
            "extra": "mean: 2.1875148976666687 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.082675045905713,
            "unit": "iter/sec",
            "range": "stddev: 0.006377814706667571",
            "extra": "mean: 141.18959199999873 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.28363233775277263,
            "unit": "iter/sec",
            "range": "stddev: 0.08833489648410286",
            "extra": "mean: 3.5256910686666743 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.2420709334709591,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.131020546999991 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.2883361865501272,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4681737730000464 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.2754611469558073,
            "unit": "iter/sec",
            "range": "stddev: 0.032535324218207935",
            "extra": "mean: 3.63027603366667 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.3116212384624512,
            "unit": "iter/sec",
            "range": "stddev: 0.32926170705934593",
            "extra": "mean: 3.2090238936666537 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.30787238594531535,
            "unit": "iter/sec",
            "range": "stddev: 0.4298695040288346",
            "extra": "mean: 3.248099036000004 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.30089554174022126,
            "unit": "iter/sec",
            "range": "stddev: 0.3914500638731578",
            "extra": "mean: 3.323412484666695 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bd21308aba0ff3067c1209eef227ae4d9407759",
          "message": "segmentation_shape consistency (#463)\n\n* segmentation_shape consistency\n\n* update funtracks (include mask.__isub__ fix)\n\n* make benchmark comparison use separate uvs\n\n* wrong funtracks commit (funtracks PR 260)\n\n* few cosmetic benchmark changes\n\n* renew pinned funtracks commit\n\n* fix tests, because the latest funtracks writes segmentation_shape in two places in the zattrs (within geff, and in top level)\n\n* Update to funtracks 2.1.0-a3\n\n* Use new geff helper functions from funtracks\n\n* Fix zarr v2 incompatibility\n\n---------\n\nCo-authored-by: Caroline Malin-Mayor <malinmayorc@janelia.hhmi.org>",
          "timestamp": "2026-08-20T12:39:37-07:00",
          "tree_id": "11d81e124685e4af2d28308a41ee105ee21082be",
          "url": "https://github.com/funkelab/motile_tracker/commit/7bd21308aba0ff3067c1209eef227ae4d9407759"
        },
        "date": 1787255186558,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6849198616529657,
            "unit": "iter/sec",
            "range": "stddev: 0.14164914617626367",
            "extra": "mean: 372.45059500001315 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.22266646836515488,
            "unit": "iter/sec",
            "range": "stddev: 1.3764504237628037",
            "extra": "mean: 4.491021963666668 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.1815015756529177,
            "unit": "iter/sec",
            "range": "stddev: 0.008821571360841366",
            "extra": "mean: 314.3169903333387 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.12743533715475,
            "unit": "iter/sec",
            "range": "stddev: 0.021059520620454998",
            "extra": "mean: 319.75081566667046 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.916400332271387,
            "unit": "iter/sec",
            "range": "stddev: 0.002207375157762485",
            "extra": "mean: 91.60528833335017 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.530340138376618,
            "unit": "iter/sec",
            "range": "stddev: 0.19257677486802305",
            "extra": "mean: 1.8855823416666528 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.456069491877657,
            "unit": "iter/sec",
            "range": "stddev: 0.20470954171050681",
            "extra": "mean: 2.192648308666643 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.990465331509233,
            "unit": "iter/sec",
            "range": "stddev: 0.00719817265102095",
            "extra": "mean: 143.05199333333954 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2819616579283544,
            "unit": "iter/sec",
            "range": "stddev: 0.0411037516718954",
            "extra": "mean: 3.5465815010000292 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.24103047758152188,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.148852916999999 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.2872368928659921,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.4814469340000187 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.2791851130959714,
            "unit": "iter/sec",
            "range": "stddev: 0.022730468895351047",
            "extra": "mean: 3.5818528749999814 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.319431131520572,
            "unit": "iter/sec",
            "range": "stddev: 0.3269270380554076",
            "extra": "mean: 3.1305652496666503 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.3151986920311659,
            "unit": "iter/sec",
            "range": "stddev: 0.3767661268549983",
            "extra": "mean: 3.172601997666675 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.31020663026500156,
            "unit": "iter/sec",
            "range": "stddev: 0.4090633164131715",
            "extra": "mean: 3.2236577250000287 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "66853113+pre-commit-ci[bot]@users.noreply.github.com",
            "name": "pre-commit-ci[bot]",
            "username": "pre-commit-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1e1a8adca6ce92d9bb1adacba702c57117e761ac",
          "message": "[pre-commit.ci] pre-commit autoupdate (#484)\n\nupdates:\n- [github.com/astral-sh/ruff-pre-commit: v0.16.3 → v0.16.5](https://github.com/astral-sh/ruff-pre-commit/compare/v0.16.3...v0.16.5)\n\nCo-authored-by: pre-commit-ci[bot] <66853113+pre-commit-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-31T16:27:29-07:00",
          "tree_id": "17ab1f24cdaa3c90b09df47c899796b3f427f1e5",
          "url": "https://github.com/funkelab/motile_tracker/commit/1e1a8adca6ce92d9bb1adacba702c57117e761ac"
        },
        "date": 1788219236781,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.348025731332105,
            "unit": "iter/sec",
            "range": "stddev: 0.019722754115149774",
            "extra": "mean: 298.6834870000005 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.2329871320404721,
            "unit": "iter/sec",
            "range": "stddev: 1.579594278996316",
            "extra": "mean: 4.292082533666668 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.3815602323458283,
            "unit": "iter/sec",
            "range": "stddev: 0.007313295602040829",
            "extra": "mean: 295.72148099999634 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.2586853109580196,
            "unit": "iter/sec",
            "range": "stddev: 0.019100378020748952",
            "extra": "mean: 306.8722213333359 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.524483890874327,
            "unit": "iter/sec",
            "range": "stddev: 0.0027118388838811933",
            "extra": "mean: 86.77178166666977 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5638719180681434,
            "unit": "iter/sec",
            "range": "stddev: 0.19193041310881603",
            "extra": "mean: 1.7734523886666598 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.4552629707157641,
            "unit": "iter/sec",
            "range": "stddev: 0.16295330591088122",
            "extra": "mean: 2.1965326949999926 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.525771005644298,
            "unit": "iter/sec",
            "range": "stddev: 0.007729237265860993",
            "extra": "mean: 132.87675099999774 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2947435253123149,
            "unit": "iter/sec",
            "range": "stddev: 0.057573132671891056",
            "extra": "mean: 3.3927802110000016 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.24957598724405014,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 4.006795730000022 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.30523208533592194,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.2761955510000007 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.29900372318240026,
            "unit": "iter/sec",
            "range": "stddev: 0.3430312813607488",
            "extra": "mean: 3.3444399600000074 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.30350353773319383,
            "unit": "iter/sec",
            "range": "stddev: 0.42386639648231833",
            "extra": "mean: 3.2948545096666635 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.3060600123623026,
            "unit": "iter/sec",
            "range": "stddev: 0.4485135635460096",
            "extra": "mean: 3.267333070666666 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.32422882649154655,
            "unit": "iter/sec",
            "range": "stddev: 0.4722432081509063",
            "extra": "mean: 3.084241493333328 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e130fc07318e337481a791cbf5318b6575fcdf40",
          "message": "Merge pull request #486 from live-image-tracking-tools/fix_stale_seg\n\nFix stale segmentation when loading tracks from geff or MotileRun",
          "timestamp": "2026-09-04T10:24:30-04:00",
          "tree_id": "7fc570b430bc6105c8ef19185ee3a6c3de6f4038",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/e130fc07318e337481a791cbf5318b6575fcdf40"
        },
        "date": 1788536916007,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.230828002512911,
            "unit": "iter/sec",
            "range": "stddev: 0.01855533612799499",
            "extra": "mean: 309.51817899999884 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.23926966703114558,
            "unit": "iter/sec",
            "range": "stddev: 1.471348429648894",
            "extra": "mean: 4.17938476033333 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 3.3837125573538787,
            "unit": "iter/sec",
            "range": "stddev: 0.011244501057892316",
            "extra": "mean: 295.5333773333327 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 3.312508004054469,
            "unit": "iter/sec",
            "range": "stddev: 0.014276992538410319",
            "extra": "mean: 301.8860630000025 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.145796540980754,
            "unit": "iter/sec",
            "range": "stddev: 0.0017045568524765853",
            "extra": "mean: 89.71992233333974 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 0.5497086234534877,
            "unit": "iter/sec",
            "range": "stddev: 0.16692660656805675",
            "extra": "mean: 1.8191455570000035 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 0.45730063098231366,
            "unit": "iter/sec",
            "range": "stddev: 0.1431812855570982",
            "extra": "mean: 2.1867452879999973 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.480859976622048,
            "unit": "iter/sec",
            "range": "stddev: 0.007517739428654273",
            "extra": "mean: 133.67447099999671 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.2973469710991692,
            "unit": "iter/sec",
            "range": "stddev: 0.13002696894440452",
            "extra": "mean: 3.363074445666664 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.2520731692899409,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.967102103000002 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.30798090029467845,
            "unit": "iter/sec",
            "range": "stddev: 0",
            "extra": "mean: 3.2469545969999842 sec\nrounds: 1"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.30258419212223137,
            "unit": "iter/sec",
            "range": "stddev: 0.34301662191035376",
            "extra": "mean: 3.304865310333336 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.3067615186779923,
            "unit": "iter/sec",
            "range": "stddev: 0.37637235021475335",
            "extra": "mean: 3.2598612900000035 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.30073632917388293,
            "unit": "iter/sec",
            "range": "stddev: 0.4414925905796943",
            "extra": "mean: 3.3251719296666997 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.3237386299395598,
            "unit": "iter/sec",
            "range": "stddev: 0.4605909441161579",
            "extra": "mean: 3.0889115710000206 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b628b4af19c1ad818ad3ba98ac3b9b371ad66a14",
          "message": "Merge pull request #453 from live-image-tracking-tools/fastplotlib-treeview\n\nFastplotlib TreePlot",
          "timestamp": "2026-09-06T09:15:21-04:00",
          "tree_id": "2e6a0ba1c1b25b4c5ff66c57cb382aee5767bddc",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/b628b4af19c1ad818ad3ba98ac3b9b371ad66a14"
        },
        "date": 1788700580588,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.8933781360978865,
            "unit": "iter/sec",
            "range": "stddev: 0.13201687803136258",
            "extra": "mean: 345.6167679999946 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b7939c0c423fded945969a89f218d9c901b6f42",
          "message": "Merge pull request #458 from live-image-tracking-tools/track_from_scratch\n\nTracking from scratch",
          "timestamp": "2026-09-06T09:23:51-04:00",
          "tree_id": "a36c6e90cd9ff3936b486bf8d7248bfec0555e99",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/7b7939c0c423fded945969a89f218d9c901b6f42"
        },
        "date": 1788701098971,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.7087656498855814,
            "unit": "iter/sec",
            "range": "stddev: 0.12645361329277743",
            "extra": "mean: 369.17184033334155 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "818189c9f6fa0a31b117b55149cc948a40b40a22",
          "message": "Merge pull request #509 from live-image-tracking-tools/ci-bugfix\n\nAdd wgpu dependency to the workflow that only runs on main",
          "timestamp": "2026-09-11T18:33:38+02:00",
          "tree_id": "d312b82166e0bf47042f49d70841cbd2bfbe973b",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/818189c9f6fa0a31b117b55149cc948a40b40a22"
        },
        "date": 1789144701823,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.5629216802428556,
            "unit": "iter/sec",
            "range": "stddev: 0.010596980694741047",
            "extra": "mean: 280.668532666662 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4521699811253543,
            "unit": "iter/sec",
            "range": "stddev: 1.3415425240148724",
            "extra": "mean: 2.2115576923333435 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.405420577769777,
            "unit": "iter/sec",
            "range": "stddev: 0.0014819781883859506",
            "extra": "mean: 156.11777366665555 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.145074428803738,
            "unit": "iter/sec",
            "range": "stddev: 0.006059318712411327",
            "extra": "mean: 162.73195899999374 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.796641104491362,
            "unit": "iter/sec",
            "range": "stddev: 0.0015966168179953732",
            "extra": "mean: 92.6213986666653 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 42.62218743999823,
            "unit": "iter/sec",
            "range": "stddev: 0.00041488015973368587",
            "extra": "mean: 23.46195866666297 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 44.34584818499985,
            "unit": "iter/sec",
            "range": "stddev: 0.000662792066553243",
            "extra": "mean: 22.550025333335572 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.124263307537612,
            "unit": "iter/sec",
            "range": "stddev: 0.0059554391814156185",
            "extra": "mean: 140.36539033333875 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.976977499497267,
            "unit": "iter/sec",
            "range": "stddev: 0.291750479626003",
            "extra": "mean: 1.0235650263333393 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7927125520763215,
            "unit": "iter/sec",
            "range": "stddev: 0.01023839727718503",
            "extra": "mean: 1.2614913153333305 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.7809839976639199,
            "unit": "iter/sec",
            "range": "stddev: 0.015901629087803324",
            "extra": "mean: 1.280435966666668 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.0429261549892184,
            "unit": "iter/sec",
            "range": "stddev: 0.018766602147093688",
            "extra": "mean: 958.8406573333449 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.9437067011715441,
            "unit": "iter/sec",
            "range": "stddev: 0.4460898155957535",
            "extra": "mean: 1.0596512653333623 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.1974393425435463,
            "unit": "iter/sec",
            "range": "stddev: 0.021244481831388537",
            "extra": "mean: 835.1153703333694 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8769614364305602,
            "unit": "iter/sec",
            "range": "stddev: 0.5079111531993333",
            "extra": "mean: 1.1403009966666673 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "05855398e3bfe80f1a1a1b39494e5f9f9136b3b7",
          "message": "Merge pull request #511 from live-image-tracking-tools/detect-t-field\n\nautodetect t for time field",
          "timestamp": "2026-09-16T11:28:06-04:00",
          "tree_id": "a39d72d11c3576baff8118adbe1d843dc20a568a",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/05855398e3bfe80f1a1a1b39494e5f9f9136b3b7"
        },
        "date": 1789572791000,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.4059330904853313,
            "unit": "iter/sec",
            "range": "stddev: 0.014715827193893916",
            "extra": "mean: 293.6052979999981 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.45629584856123445,
            "unit": "iter/sec",
            "range": "stddev: 1.3685397123413434",
            "extra": "mean: 2.191560591999997 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.119715930169111,
            "unit": "iter/sec",
            "range": "stddev: 0.0008093449292142403",
            "extra": "mean: 140.455042000004 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.917543558699359,
            "unit": "iter/sec",
            "range": "stddev: 0.006060029827789358",
            "extra": "mean: 144.55998600000441 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.620896918410399,
            "unit": "iter/sec",
            "range": "stddev: 0.0013130030472214141",
            "extra": "mean: 86.05187766666707 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.66794993028611,
            "unit": "iter/sec",
            "range": "stddev: 0.000645696250403134",
            "extra": "mean: 24.589387999990702 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 41.68651407918184,
            "unit": "iter/sec",
            "range": "stddev: 0.001377224898416299",
            "extra": "mean: 23.98857333334566 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.363868019543493,
            "unit": "iter/sec",
            "range": "stddev: 0.006959448332639006",
            "extra": "mean: 135.79819700000448 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8911715120994612,
            "unit": "iter/sec",
            "range": "stddev: 0.371608833632156",
            "extra": "mean: 1.122118454666662 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.736034007715291,
            "unit": "iter/sec",
            "range": "stddev: 0.02102496155859935",
            "extra": "mean: 1.3586328750000025 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.7403580240854637,
            "unit": "iter/sec",
            "range": "stddev: 0.021409286619808305",
            "extra": "mean: 1.3506978616666743 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.0040473563942456,
            "unit": "iter/sec",
            "range": "stddev: 0.03264303929266033",
            "extra": "mean: 995.9689586666703 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.8542237862918098,
            "unit": "iter/sec",
            "range": "stddev: 0.545086497609597",
            "extra": "mean: 1.1706534236666546 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.120060886270828,
            "unit": "iter/sec",
            "range": "stddev: 0.022882383096085562",
            "extra": "mean: 892.8086073333361 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.7715970675052211,
            "unit": "iter/sec",
            "range": "stddev: 0.6377860464793191",
            "extra": "mean: 1.2960132200000014 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45268832f91614750e180d4e7736cf06729e70b9",
          "message": "Merge pull request #487 from live-image-tracking-tools/set_division_action\n\nAdd button for set/break division action",
          "timestamp": "2026-09-16T11:30:13-04:00",
          "tree_id": "0754aff2904ea16c86de0e547883ea9c53636bda",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/45268832f91614750e180d4e7736cf06729e70b9"
        },
        "date": 1789572900249,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.4377614174049826,
            "unit": "iter/sec",
            "range": "stddev: 0.016604444117933204",
            "extra": "mean: 290.8869693333334 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4491309483674928,
            "unit": "iter/sec",
            "range": "stddev: 1.3588270668351743",
            "extra": "mean: 2.2265221393333356 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.16938538662024,
            "unit": "iter/sec",
            "range": "stddev: 0.0027258321561407276",
            "extra": "mean: 162.09070066667172 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.193498097490699,
            "unit": "iter/sec",
            "range": "stddev: 0.005847340590103966",
            "extra": "mean: 161.4596443333293 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.504577910810212,
            "unit": "iter/sec",
            "range": "stddev: 0.0021304463115591863",
            "extra": "mean: 95.19659033333501 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.974565844087145,
            "unit": "iter/sec",
            "range": "stddev: 0.0009140652951066947",
            "extra": "mean: 24.40538366666563 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.06785356119012,
            "unit": "iter/sec",
            "range": "stddev: 0.0007505033667170879",
            "extra": "mean: 23.21917433333927 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.060253637776077,
            "unit": "iter/sec",
            "range": "stddev: 0.006324760816473696",
            "extra": "mean: 141.6379710000039 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9576703322300951,
            "unit": "iter/sec",
            "range": "stddev: 0.29553835635129283",
            "extra": "mean: 1.0442006673333328 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7806126941764112,
            "unit": "iter/sec",
            "range": "stddev: 0.013198732841318034",
            "extra": "mean: 1.2810450143333298 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.7688199845732128,
            "unit": "iter/sec",
            "range": "stddev: 0.006579695725792226",
            "extra": "mean: 1.3006945969999986 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.047805270590371,
            "unit": "iter/sec",
            "range": "stddev: 0.01197088258749625",
            "extra": "mean: 954.3758063333314 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.9504357037726457,
            "unit": "iter/sec",
            "range": "stddev: 0.41251792767591755",
            "extra": "mean: 1.0521490259999855 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.1882560208627737,
            "unit": "iter/sec",
            "range": "stddev: 0.009861662033448551",
            "extra": "mean: 841.5694786666563 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8781261003047942,
            "unit": "iter/sec",
            "range": "stddev: 0.4812607913697149",
            "extra": "mean: 1.1387886086666867 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f0dcdb63281814a5174e907dbbf18f25e1c278e",
          "message": "Clear the views when the results list becomes empty (#512)\n\n* clear layers and treeview when tracklist is empty\n\n* use .clear instead of .reset in TV.update_tracks (+ old precommit fixes)",
          "timestamp": "2026-09-16T11:29:57-07:00",
          "tree_id": "945d12e90ebb161fcfb0eabddeaa0b494914ef1f",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/0f0dcdb63281814a5174e907dbbf18f25e1c278e"
        },
        "date": 1789583644132,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 4.189088331415483,
            "unit": "iter/sec",
            "range": "stddev: 0.005037527810898033",
            "extra": "mean: 238.71542466666065 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5402251193487733,
            "unit": "iter/sec",
            "range": "stddev: 1.1723408416905607",
            "extra": "mean: 1.8510801593333401 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.631571114747514,
            "unit": "iter/sec",
            "range": "stddev: 0.0008677944192061688",
            "extra": "mean: 115.8537636666684 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.084776448412125,
            "unit": "iter/sec",
            "range": "stddev: 0.011434972690667464",
            "extra": "mean: 123.68925800000359 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 14.408768461810448,
            "unit": "iter/sec",
            "range": "stddev: 0.0026419119770555105",
            "extra": "mean: 69.40218400000238 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 49.96194731554128,
            "unit": "iter/sec",
            "range": "stddev: 0.0010453129762973549",
            "extra": "mean: 20.015232666660648 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 47.84633975740179,
            "unit": "iter/sec",
            "range": "stddev: 0.0027161424437239113",
            "extra": "mean: 20.90024033333293 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 10.114050347042232,
            "unit": "iter/sec",
            "range": "stddev: 0.005731993405089802",
            "extra": "mean: 98.87235733332507 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.11085454937868,
            "unit": "iter/sec",
            "range": "stddev: 0.37288387675536894",
            "extra": "mean: 900.2078629999914 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.035010042702442,
            "unit": "iter/sec",
            "range": "stddev: 0.006253182671561533",
            "extra": "mean: 966.1742000000023 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.0099946257007684,
            "unit": "iter/sec",
            "range": "stddev: 0.014355616734785259",
            "extra": "mean: 990.104278333329 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.3669977651600542,
            "unit": "iter/sec",
            "range": "stddev: 0.01850861991164802",
            "extra": "mean: 731.5300913333355 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.1054735843842505,
            "unit": "iter/sec",
            "range": "stddev: 0.494705466861809",
            "extra": "mean: 904.5896836666619 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.4581430182279582,
            "unit": "iter/sec",
            "range": "stddev: 0.007850552629187981",
            "extra": "mean: 685.8037843333591 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.9996038253499093,
            "unit": "iter/sec",
            "range": "stddev: 0.5628927222236759",
            "extra": "mean: 1.00039633166665 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c018835e26f5fa9474fe40346b5a935d09b86487",
          "message": "dont refresh labels layers twice on every mode change (#522)",
          "timestamp": "2026-09-17T10:13:20-07:00",
          "tree_id": "45d6a74c9a23c34b49d65a64483a5eaf5ad41710",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/c018835e26f5fa9474fe40346b5a935d09b86487"
        },
        "date": 1789665490331,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.1613564387815853,
            "unit": "iter/sec",
            "range": "stddev: 0.0092810517070185",
            "extra": "mean: 316.3199149999703 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.45524202941051983,
            "unit": "iter/sec",
            "range": "stddev: 1.4226860268060375",
            "extra": "mean: 2.1966337363333346 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.1257121589609245,
            "unit": "iter/sec",
            "range": "stddev: 0.0026304142531687127",
            "extra": "mean: 163.2463253333185 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.963458775159541,
            "unit": "iter/sec",
            "range": "stddev: 0.007737798663744179",
            "extra": "mean: 167.68792033332147 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.465327788213429,
            "unit": "iter/sec",
            "range": "stddev: 0.0020337055708580234",
            "extra": "mean: 95.55362433331993 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 41.74839320528866,
            "unit": "iter/sec",
            "range": "stddev: 0.0012478985491839482",
            "extra": "mean: 23.953017666637304 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.692287858222485,
            "unit": "iter/sec",
            "range": "stddev: 0.0017799228027351034",
            "extra": "mean: 22.887334333347553 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.887742222666133,
            "unit": "iter/sec",
            "range": "stddev: 0.005300521347959506",
            "extra": "mean: 145.18545666665736 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9330205641893516,
            "unit": "iter/sec",
            "range": "stddev: 0.31749532544785924",
            "extra": "mean: 1.0717877380000118 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7688377697221198,
            "unit": "iter/sec",
            "range": "stddev: 0.00598641778572249",
            "extra": "mean: 1.3006645086666708 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.7731844702235167,
            "unit": "iter/sec",
            "range": "stddev: 0.014171662544008033",
            "extra": "mean: 1.2933524126666878 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.027464014822132,
            "unit": "iter/sec",
            "range": "stddev: 0.009293953949189044",
            "extra": "mean: 973.2700956666728 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.9444498951096452,
            "unit": "iter/sec",
            "range": "stddev: 0.42890641004251157",
            "extra": "mean: 1.0588174186666681 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.200147420348435,
            "unit": "iter/sec",
            "range": "stddev: 0.009833224540769066",
            "extra": "mean: 833.2309706666479 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.872689615440454,
            "unit": "iter/sec",
            "range": "stddev: 0.49188167576791303",
            "extra": "mean: 1.145882777000035 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54c05d4d6f78f78b964dc74f897fef84f1984724",
          "message": "Merge pull request #521 from live-image-tracking-tools/517-allowing-node-centering-in-paint-mode\n\nRefine node centering criteria",
          "timestamp": "2026-09-18T15:40:43+02:00",
          "tree_id": "d39da1db1f33d08a83e9008dcbef7de1fb16d134",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/54c05d4d6f78f78b964dc74f897fef84f1984724"
        },
        "date": 1789739133092,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.325388842677721,
            "unit": "iter/sec",
            "range": "stddev: 0.014688162418511386",
            "extra": "mean: 300.7167123333356 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4631432384666827,
            "unit": "iter/sec",
            "range": "stddev: 1.4125235656381707",
            "extra": "mean: 2.1591592339999957 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.166159563416907,
            "unit": "iter/sec",
            "range": "stddev: 0.0014535809655984073",
            "extra": "mean: 162.17549833333558 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.988209383394044,
            "unit": "iter/sec",
            "range": "stddev: 0.00636218298391133",
            "extra": "mean: 166.99482866666435 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.238110570072317,
            "unit": "iter/sec",
            "range": "stddev: 0.002719136715200977",
            "extra": "mean: 97.67427233333119 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 41.35293002737085,
            "unit": "iter/sec",
            "range": "stddev: 0.0013275331698467917",
            "extra": "mean: 24.18208333334822 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.00982774562525,
            "unit": "iter/sec",
            "range": "stddev: 0.0007067648255172615",
            "extra": "mean: 23.250500000007907 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.9876888405732505,
            "unit": "iter/sec",
            "range": "stddev: 0.005380401883998693",
            "extra": "mean: 143.1088336666638 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9106621293784078,
            "unit": "iter/sec",
            "range": "stddev: 0.3131002911798873",
            "extra": "mean: 1.0981021036666714 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7301135296336195,
            "unit": "iter/sec",
            "range": "stddev: 0.004771649453385179",
            "extra": "mean: 1.3696500056666707 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.7385368695858181,
            "unit": "iter/sec",
            "range": "stddev: 0.0023700113858618524",
            "extra": "mean: 1.35402854100001 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.0040569036331288,
            "unit": "iter/sec",
            "range": "stddev: 0.012832122314723669",
            "extra": "mean: 995.9594883333315 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.8999920529801699,
            "unit": "iter/sec",
            "range": "stddev: 0.47381300148129873",
            "extra": "mean: 1.1111209223333371 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.1397467925304758,
            "unit": "iter/sec",
            "range": "stddev: 0.011714826037462137",
            "extra": "mean: 877.3878606666585 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8259252216064554,
            "unit": "iter/sec",
            "range": "stddev: 0.53937153089662",
            "extra": "mean: 1.2107633643333504 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6294e96e1c8deb2482330abc71c80abbd33a2c14",
          "message": "Merge pull request #518 from live-image-tracking-tools/fix_revive_by_paint_not_supported_warning\n\nFix revive by paint not supported warning",
          "timestamp": "2026-09-21T11:37:40-04:00",
          "tree_id": "12807b2494dbd88a8aaac500e6d9bc03fc38c29d",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/6294e96e1c8deb2482330abc71c80abbd33a2c14"
        },
        "date": 1790005356298,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.8940261761523467,
            "unit": "iter/sec",
            "range": "stddev: 0.13387234416698834",
            "extra": "mean: 345.53937633332527 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4673555048636609,
            "unit": "iter/sec",
            "range": "stddev: 1.3389789309085232",
            "extra": "mean: 2.1396987723333325 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.298118332599786,
            "unit": "iter/sec",
            "range": "stddev: 0.0023735476828234485",
            "extra": "mean: 158.77758199998956 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.187008532270463,
            "unit": "iter/sec",
            "range": "stddev: 0.008289186251107741",
            "extra": "mean: 161.62899966666564 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.083076958216871,
            "unit": "iter/sec",
            "range": "stddev: 0.00699959073253329",
            "extra": "mean: 99.17607533334187 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 42.67977546567384,
            "unit": "iter/sec",
            "range": "stddev: 0.0014872280877868856",
            "extra": "mean: 23.430301333339305 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 45.356049981518794,
            "unit": "iter/sec",
            "range": "stddev: 0.000676902259863306",
            "extra": "mean: 22.04777533333413 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.0886566328869085,
            "unit": "iter/sec",
            "range": "stddev: 0.002361864016160814",
            "extra": "mean: 141.0704526666772 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8381807058118841,
            "unit": "iter/sec",
            "range": "stddev: 0.36435857265081756",
            "extra": "mean: 1.1930601516666666 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7851029592198837,
            "unit": "iter/sec",
            "range": "stddev: 0.008548120810773234",
            "extra": "mean: 1.273718291666673 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8364955189873112,
            "unit": "iter/sec",
            "range": "stddev: 0.014430458901623712",
            "extra": "mean: 1.1954636663333627 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.7876580029646805,
            "unit": "iter/sec",
            "range": "stddev: 0.4840825950447691",
            "extra": "mean: 1.2695865416666645 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.2072977677874517,
            "unit": "iter/sec",
            "range": "stddev: 0.011728746503999571",
            "extra": "mean: 828.29607299999 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.161201753302828,
            "unit": "iter/sec",
            "range": "stddev: 0.009282845867922551",
            "extra": "mean: 861.1767913333589 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0164374076621188,
            "unit": "iter/sec",
            "range": "stddev: 0.013811997966892661",
            "extra": "mean: 983.8284113333392 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "073fded36a329c8c0629284ca61b2899e1a8aa78",
          "message": "Merge pull request #526 from live-image-tracking-tools/move_tracking_from_scratch\n\nMove tracking from scratch",
          "timestamp": "2026-09-21T11:42:01-04:00",
          "tree_id": "12a0c052de898e4b45ce394f214194cb1c678168",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/073fded36a329c8c0629284ca61b2899e1a8aa78"
        },
        "date": 1790005614267,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6636851364134566,
            "unit": "iter/sec",
            "range": "stddev: 0.12541934716786415",
            "extra": "mean: 375.41974699999986 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.46931325121156453,
            "unit": "iter/sec",
            "range": "stddev: 1.398779203267102",
            "extra": "mean: 2.1307729910000006 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.218064164946112,
            "unit": "iter/sec",
            "range": "stddev: 0.0015117509247328362",
            "extra": "mean: 160.82175633333406 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.155391365415283,
            "unit": "iter/sec",
            "range": "stddev: 0.00636868008958697",
            "extra": "mean: 162.45920699999772 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.743905048920258,
            "unit": "iter/sec",
            "range": "stddev: 0.0016703209884082154",
            "extra": "mean: 93.0760273333296 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 43.50210380521976,
            "unit": "iter/sec",
            "range": "stddev: 0.0005666719016015565",
            "extra": "mean: 22.987394000011818 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.29621909272268,
            "unit": "iter/sec",
            "range": "stddev: 0.001081298833386717",
            "extra": "mean: 23.096705000000384 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.130107492074334,
            "unit": "iter/sec",
            "range": "stddev: 0.004442904467824562",
            "extra": "mean: 140.25034000000383 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8538167979498413,
            "unit": "iter/sec",
            "range": "stddev: 0.2806290603835077",
            "extra": "mean: 1.1712114383333396 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7459939993550657,
            "unit": "iter/sec",
            "range": "stddev: 0.03154941620277629",
            "extra": "mean: 1.3404933563333354 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8164136660540533,
            "unit": "iter/sec",
            "range": "stddev: 0.006159931303350042",
            "extra": "mean: 1.224869256333335 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.700761641126254,
            "unit": "iter/sec",
            "range": "stddev: 0.35369879636688795",
            "extra": "mean: 1.427018748333334 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.813784992833,
            "unit": "iter/sec",
            "range": "stddev: 0.4720662892642288",
            "extra": "mean: 1.2288258063333615 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.1586623818116417,
            "unit": "iter/sec",
            "range": "stddev: 0.0069767594650504",
            "extra": "mean: 863.0641813333378 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.9857496812534081,
            "unit": "iter/sec",
            "range": "stddev: 0.0114460790061937",
            "extra": "mean: 1.0144563259999966 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "66d49373f54ec58bcef7a7d6f799bacb52ef0b87",
          "message": "Select tracklet id with option click (#525)\n\n* make option+click select a tracklet ID\n\n* update viewer text overlay\n\n* add checkbox to toggle canvas overlay\n\n* test canvas overlay toggle\n\n* test pick track id feature\n\n* update tutorial\n\n* remove obsolete test\n\n* make label more clear\n\n* fix merge artifacts",
          "timestamp": "2026-09-21T22:55:05-07:00",
          "tree_id": "8590fc26e6efabf316f5c8a82ab33ea1b7ba23af",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/66d49373f54ec58bcef7a7d6f799bacb52ef0b87"
        },
        "date": 1790056788665,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.84856107856884,
            "unit": "iter/sec",
            "range": "stddev: 0.13439526198333204",
            "extra": "mean: 351.0544350000089 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4735970185483966,
            "unit": "iter/sec",
            "range": "stddev: 1.334866602495585",
            "extra": "mean: 2.111499779000004 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.273774022265535,
            "unit": "iter/sec",
            "range": "stddev: 0.0003533208842143908",
            "extra": "mean: 159.39369133332093 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.190986484993407,
            "unit": "iter/sec",
            "range": "stddev: 0.0075852016168156365",
            "extra": "mean: 161.52514666668102 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.658066279821183,
            "unit": "iter/sec",
            "range": "stddev: 0.0010590883544573575",
            "extra": "mean: 93.82565033333397 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 43.95257540554848,
            "unit": "iter/sec",
            "range": "stddev: 0.0010265682082635109",
            "extra": "mean: 22.751795333334712 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.44928712175223,
            "unit": "iter/sec",
            "range": "stddev: 0.0003497477157887288",
            "extra": "mean: 23.01533733333372 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.056447880763029,
            "unit": "iter/sec",
            "range": "stddev: 0.004985111994535877",
            "extra": "mean: 141.71436066666843 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8629514226177099,
            "unit": "iter/sec",
            "range": "stddev: 0.30786900135656986",
            "extra": "mean: 1.1588137799999931 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7760576002905902,
            "unit": "iter/sec",
            "range": "stddev: 0.01003469742595991",
            "extra": "mean: 1.288564147333337 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8472966091687867,
            "unit": "iter/sec",
            "range": "stddev: 0.008162594456914748",
            "extra": "mean: 1.1802242440000061 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.8486742073486228,
            "unit": "iter/sec",
            "range": "stddev: 0.39956298588888184",
            "extra": "mean: 1.1783084619999709 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.9661400089658252,
            "unit": "iter/sec",
            "range": "stddev: 0.40837037908979573",
            "extra": "mean: 1.035046671000013 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.182488078084267,
            "unit": "iter/sec",
            "range": "stddev: 0.008194350157767741",
            "extra": "mean: 845.674487999986 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.021769733297186,
            "unit": "iter/sec",
            "range": "stddev: 0.008167404668654722",
            "extra": "mean: 978.6940906666549 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8866a9dd6e4250937ec12d9572eac957a6f47c4f",
          "message": "Merge pull request #527 from live-image-tracking-tools/start_new_track_with_M\n\nRewire request_new_track through the M keybind for all views",
          "timestamp": "2026-09-22T09:32:08+02:00",
          "tree_id": "f86342422c4620cfd2e3921fd4144c381b79764e",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/8866a9dd6e4250937ec12d9572eac957a6f47c4f"
        },
        "date": 1790062580030,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.0455664959105904,
            "unit": "iter/sec",
            "range": "stddev: 0.1488326172519874",
            "extra": "mean: 328.3461389999995 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.582589569501727,
            "unit": "iter/sec",
            "range": "stddev: 1.1076441486742346",
            "extra": "mean: 1.7164742596666684 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.72518992608032,
            "unit": "iter/sec",
            "range": "stddev: 0.0012263475048145268",
            "extra": "mean: 114.61068566667147 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.497652173766767,
            "unit": "iter/sec",
            "range": "stddev: 0.0054480352168103045",
            "extra": "mean: 117.67956366666965 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 14.15619160394047,
            "unit": "iter/sec",
            "range": "stddev: 0.0027247395288661977",
            "extra": "mean: 70.6404679999982 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 52.89568804578076,
            "unit": "iter/sec",
            "range": "stddev: 0.0005922774893632844",
            "extra": "mean: 18.905132666664787 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 52.763387443241136,
            "unit": "iter/sec",
            "range": "stddev: 0.0008631042540706138",
            "extra": "mean: 18.952536000000464 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 9.165170635863053,
            "unit": "iter/sec",
            "range": "stddev: 0.007709911204273645",
            "extra": "mean: 109.1087160000086 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9857700867791107,
            "unit": "iter/sec",
            "range": "stddev: 0.3281574186347035",
            "extra": "mean: 1.0144353266666712 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.9306742985830749,
            "unit": "iter/sec",
            "range": "stddev: 0.020766984865561666",
            "extra": "mean: 1.0744897560000009 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.0158512078157742,
            "unit": "iter/sec",
            "range": "stddev: 0.014098761542856234",
            "extra": "mean: 984.3961323333398 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.9531446230485946,
            "unit": "iter/sec",
            "range": "stddev: 0.4796559378212731",
            "extra": "mean: 1.0491587276666792 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.5127331804325843,
            "unit": "iter/sec",
            "range": "stddev: 0.01372526034557081",
            "extra": "mean: 661.0551106666662 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.4445709001479443,
            "unit": "iter/sec",
            "range": "stddev: 0.002647023939246252",
            "extra": "mean: 692.2470886666664 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.2236647212504814,
            "unit": "iter/sec",
            "range": "stddev: 0.016860350204537192",
            "extra": "mean: 817.2173166666804 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "16459e6f21f66e7d0d969cfadcc12a6e90b9b2ca",
          "message": "set navigation_widget fields upon treewidget update_tracks (#531)",
          "timestamp": "2026-09-22T07:59:08-07:00",
          "tree_id": "7d766ae5c3faa4c89d61eb824426e07fb3be14af",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/16459e6f21f66e7d0d969cfadcc12a6e90b9b2ca"
        },
        "date": 1790089426763,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.791031772605157,
            "unit": "iter/sec",
            "range": "stddev: 0.13747968962841328",
            "extra": "mean: 358.29043933333554 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4799863577125433,
            "unit": "iter/sec",
            "range": "stddev: 1.3221460284885365",
            "extra": "mean: 2.083392546333338 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.273926127041855,
            "unit": "iter/sec",
            "range": "stddev: 0.003841800156109357",
            "extra": "mean: 159.389827000003 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.170452962873739,
            "unit": "iter/sec",
            "range": "stddev: 0.007249648712310379",
            "extra": "mean: 162.06265666666297 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.492000321894865,
            "unit": "iter/sec",
            "range": "stddev: 0.001469333632543801",
            "extra": "mean: 95.31070999999731 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 44.960006500624544,
            "unit": "iter/sec",
            "range": "stddev: 0.000824299292433385",
            "extra": "mean: 22.24198966666317 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 45.50975706436109,
            "unit": "iter/sec",
            "range": "stddev: 0.0012848932587075747",
            "extra": "mean: 21.973310000002282 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 6.957197228534185,
            "unit": "iter/sec",
            "range": "stddev: 0.005282796430399569",
            "extra": "mean: 143.73604299998988 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8504097614252686,
            "unit": "iter/sec",
            "range": "stddev: 0.2754890578489948",
            "extra": "mean: 1.175903717666671 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7678762721085607,
            "unit": "iter/sec",
            "range": "stddev: 0.016856660601655426",
            "extra": "mean: 1.3022931380000007 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8275396402707864,
            "unit": "iter/sec",
            "range": "stddev: 0.027409414150711325",
            "extra": "mean: 1.2084013276666496 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.8359383811138833,
            "unit": "iter/sec",
            "range": "stddev: 0.41159955675355814",
            "extra": "mean: 1.196260421333335 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.949662972335055,
            "unit": "iter/sec",
            "range": "stddev: 0.41725543894055084",
            "extra": "mean: 1.0530051493333208 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.1484267373483625,
            "unit": "iter/sec",
            "range": "stddev: 0.016185316750008664",
            "extra": "mean: 870.7564596666657 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0127580353661643,
            "unit": "iter/sec",
            "range": "stddev: 0.00403021306757822",
            "extra": "mean: 987.4026816666515 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27c9ffdcadda8c0dc570db37b352099865cb1f19",
          "message": "Merge pull request #507 from live-image-tracking-tools/reconcile_viewer_and_tracks_dims\n\nReconcile viewer and tracks dims",
          "timestamp": "2026-09-23T19:09:10+02:00",
          "tree_id": "701deb86ae2919e1783e378d875e77a94ea651a4",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/27c9ffdcadda8c0dc570db37b352099865cb1f19"
        },
        "date": 1790183651418,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.807306800872282,
            "unit": "iter/sec",
            "range": "stddev: 0.1333372353652963",
            "extra": "mean: 356.21329299999616 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4914878723087835,
            "unit": "iter/sec",
            "range": "stddev: 1.293584418399092",
            "extra": "mean: 2.0346382003333283 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.503783781083761,
            "unit": "iter/sec",
            "range": "stddev: 0.001360493876768759",
            "extra": "mean: 153.75664900000174 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.295125413073203,
            "unit": "iter/sec",
            "range": "stddev: 0.007038493983550264",
            "extra": "mean: 158.85307033332197 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.900198368712875,
            "unit": "iter/sec",
            "range": "stddev: 0.001995111744339072",
            "extra": "mean: 91.74144966667086 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 45.69214321466645,
            "unit": "iter/sec",
            "range": "stddev: 0.0006956532237752767",
            "extra": "mean: 21.885600666659382 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 45.938625108701764,
            "unit": "iter/sec",
            "range": "stddev: 0.0005367190228478461",
            "extra": "mean: 21.768174333336294 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.383206986768161,
            "unit": "iter/sec",
            "range": "stddev: 0.00470706231544014",
            "extra": "mean: 135.4424983333331 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8975930897682932,
            "unit": "iter/sec",
            "range": "stddev: 0.2743967120068226",
            "extra": "mean: 1.114090573333338 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8037085590480112,
            "unit": "iter/sec",
            "range": "stddev: 0.0067000236424780936",
            "extra": "mean: 1.2442321146666586 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8626860904910643,
            "unit": "iter/sec",
            "range": "stddev: 0.011106673762575731",
            "extra": "mean: 1.1591701906666572 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.8596492731601787,
            "unit": "iter/sec",
            "range": "stddev: 0.3963607305716366",
            "extra": "mean: 1.163265102666666 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.2715801235006092,
            "unit": "iter/sec",
            "range": "stddev: 0.0002680833921986835",
            "extra": "mean: 786.4231136666717 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2022832498679525,
            "unit": "iter/sec",
            "range": "stddev: 0.0024754069140293005",
            "extra": "mean: 831.7507543333326 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.043911969438219,
            "unit": "iter/sec",
            "range": "stddev: 0.019976863689290657",
            "extra": "mean: 957.9351796666818 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14ebe3e43f0d3a6983db01d33b449f53c5a292af",
          "message": "Merge pull request #482 from live-image-tracking-tools/intensity_feature\n\nAdd intensity to the feature widget",
          "timestamp": "2026-09-24T07:39:05+02:00",
          "tree_id": "69ac658c83af11d19a5af44b5d7e06e73eaaa5ce",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/14ebe3e43f0d3a6983db01d33b449f53c5a292af"
        },
        "date": 1790228621823,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5303996883635342,
            "unit": "iter/sec",
            "range": "stddev: 0.16327855171832167",
            "extra": "mean: 395.1944843333119 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4740809240634974,
            "unit": "iter/sec",
            "range": "stddev: 1.3661408950717406",
            "extra": "mean: 2.1093445216666473 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.791170862144821,
            "unit": "iter/sec",
            "range": "stddev: 0.0006192639610144536",
            "extra": "mean: 147.25001333336726 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.508376499669025,
            "unit": "iter/sec",
            "range": "stddev: 0.00719082227352758",
            "extra": "mean: 153.64814866669954 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.997952162981779,
            "unit": "iter/sec",
            "range": "stddev: 0.0022395027616746747",
            "extra": "mean: 90.92601833329657 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 43.256685706496576,
            "unit": "iter/sec",
            "range": "stddev: 0.00045379629727119867",
            "extra": "mean: 23.11781366665855 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.697172303556606,
            "unit": "iter/sec",
            "range": "stddev: 0.0020148842809212565",
            "extra": "mean: 22.884775999993206 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.4364138280993615,
            "unit": "iter/sec",
            "range": "stddev: 0.00504456902221589",
            "extra": "mean: 134.47342000002513 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8401588501108233,
            "unit": "iter/sec",
            "range": "stddev: 0.3235973955183323",
            "extra": "mean: 1.1902511053333455 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.725834710758121,
            "unit": "iter/sec",
            "range": "stddev: 0.04156075251644762",
            "extra": "mean: 1.3777241363333512 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8163342536896194,
            "unit": "iter/sec",
            "range": "stddev: 0.02319821626720809",
            "extra": "mean: 1.2249884106666589 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.8058438216642196,
            "unit": "iter/sec",
            "range": "stddev: 0.47943136320699414",
            "extra": "mean: 1.2409352446666542 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.8992137868129186,
            "unit": "iter/sec",
            "range": "stddev: 0.5232021065068454",
            "extra": "mean: 1.112082593333336 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.137217232479845,
            "unit": "iter/sec",
            "range": "stddev: 0.02080877733792695",
            "extra": "mean: 879.3394713333479 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.9800696457287469,
            "unit": "iter/sec",
            "range": "stddev: 0.024064849147001344",
            "extra": "mean: 1.02033565100002 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d4e74a3888c9c8f9547ffda7b410c34b9fdb0e7c",
          "message": "Merge pull request #528 from live-image-tracking-tools/funtracks-deprecation-warnings\n\nFuntracks deprecation warnings",
          "timestamp": "2026-09-24T13:25:05-04:00",
          "tree_id": "0a0bfa5a13d929a91ede386d3a970b9ea9dd8f6c",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/d4e74a3888c9c8f9547ffda7b410c34b9fdb0e7c"
        },
        "date": 1790270953011,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.1582251370581402,
            "unit": "iter/sec",
            "range": "stddev: 0.14826154771472677",
            "extra": "mean: 316.63353833333474 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6124100084467645,
            "unit": "iter/sec",
            "range": "stddev: 1.0305482795488476",
            "extra": "mean: 1.632892973999996 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.980741330081264,
            "unit": "iter/sec",
            "range": "stddev: 0.0012211109250804754",
            "extra": "mean: 111.34938233333476 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.822691904761134,
            "unit": "iter/sec",
            "range": "stddev: 0.004781197968850077",
            "extra": "mean: 113.34409166666622 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 14.404096617263987,
            "unit": "iter/sec",
            "range": "stddev: 0.002671725336673423",
            "extra": "mean: 69.42469400000088 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 56.27855573916666,
            "unit": "iter/sec",
            "range": "stddev: 0.0016924624159350254",
            "extra": "mean: 17.768757333338197 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 55.82930940483457,
            "unit": "iter/sec",
            "range": "stddev: 0.0013857924727322675",
            "extra": "mean: 17.911738666668953 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 9.491299232662666,
            "unit": "iter/sec",
            "range": "stddev: 0.004550916406604917",
            "extra": "mean: 105.35965366666271 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.3174615114707984,
            "unit": "iter/sec",
            "range": "stddev: 0.013636380398763128",
            "extra": "mean: 759.0354566666709 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.9914892296329461,
            "unit": "iter/sec",
            "range": "stddev: 0.004507949083726876",
            "extra": "mean: 1.0085838253333368 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.0787668792720957,
            "unit": "iter/sec",
            "range": "stddev: 0.011702020334641914",
            "extra": "mean: 926.984336666654 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.9814366858153061,
            "unit": "iter/sec",
            "range": "stddev: 0.4362770775060672",
            "extra": "mean: 1.0189144286666572 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.0740146160415034,
            "unit": "iter/sec",
            "range": "stddev: 0.4621006372464926",
            "extra": "mean: 931.0860253333431 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.4742413098679,
            "unit": "iter/sec",
            "range": "stddev: 0.009185614742525897",
            "extra": "mean: 678.3150039999933 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.3275816724726939,
            "unit": "iter/sec",
            "range": "stddev: 0.01143628937185391",
            "extra": "mean: 753.249325999993 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8eec797762d94c22cbd747e53a69f36a3edd8199",
          "message": "Merge pull request #510 from live-image-tracking-tools/repair-509\n\nRepair just and logger - introduced by #509",
          "timestamp": "2026-09-24T16:43:29-04:00",
          "tree_id": "2d5a5f3d8d465b90481afc3f24296116ff08c1c8",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/8eec797762d94c22cbd747e53a69f36a3edd8199"
        },
        "date": 1790282885863,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.0177312199567843,
            "unit": "iter/sec",
            "range": "stddev: 0.1612599476594754",
            "extra": "mean: 331.3747736666623 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5890609473519273,
            "unit": "iter/sec",
            "range": "stddev: 1.0608327292373432",
            "extra": "mean: 1.6976172066666682 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.879430782314467,
            "unit": "iter/sec",
            "range": "stddev: 0.000579863844952398",
            "extra": "mean: 112.61983166665838 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.486414483770464,
            "unit": "iter/sec",
            "range": "stddev: 0.005582245350082829",
            "extra": "mean: 117.83539466666564 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 14.461420266495711,
            "unit": "iter/sec",
            "range": "stddev: 0.0015919553826664865",
            "extra": "mean: 69.14950133333757 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 53.56255631656681,
            "unit": "iter/sec",
            "range": "stddev: 0.0005501255369044373",
            "extra": "mean: 18.66975866666583 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 56.351417054046664,
            "unit": "iter/sec",
            "range": "stddev: 0.0004454203502124717",
            "extra": "mean: 17.745782666670113 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 9.259318787533656,
            "unit": "iter/sec",
            "range": "stddev: 0.007036128604980163",
            "extra": "mean: 107.99930566667133 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.2284398638553566,
            "unit": "iter/sec",
            "range": "stddev: 0.023814935501438657",
            "extra": "mean: 814.0406619999965 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.932253716573015,
            "unit": "iter/sec",
            "range": "stddev: 0.025013844740149754",
            "extra": "mean: 1.0726693626666588 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.0331720558871589,
            "unit": "iter/sec",
            "range": "stddev: 0.02090488494560818",
            "extra": "mean: 967.8929993333251 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.9555555432961222,
            "unit": "iter/sec",
            "range": "stddev: 0.4837804333184461",
            "extra": "mean: 1.0465116413333437 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.04649641476955,
            "unit": "iter/sec",
            "range": "stddev: 0.5124404125568064",
            "extra": "mean: 955.569446666677 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.3964894839740702,
            "unit": "iter/sec",
            "range": "stddev: 0.005652319558417408",
            "extra": "mean: 716.0812963333191 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1732960517209314,
            "unit": "iter/sec",
            "range": "stddev: 0.013698829167011907",
            "extra": "mean: 852.2998083333277 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af388ceb3207d6b43d299319e7724954b35677a1",
          "message": "Merge pull request #534 from live-image-tracking-tools/test_transparent_background\n\nTest that the background is transparent when starting tracking from scratch",
          "timestamp": "2026-09-24T16:46:15-04:00",
          "tree_id": "5b94de0702cff5506444bb25488b89920e29300f",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/af388ceb3207d6b43d299319e7724954b35677a1"
        },
        "date": 1790283207435,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.685590211395385,
            "unit": "iter/sec",
            "range": "stddev: 0.15670343539315146",
            "extra": "mean: 372.35762766666386 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.49466074723276376,
            "unit": "iter/sec",
            "range": "stddev: 1.2994238810761078",
            "extra": "mean: 2.0215875336666804 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.156405154964768,
            "unit": "iter/sec",
            "range": "stddev: 0.0002812284088881232",
            "extra": "mean: 139.73496166664745 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.958967713410148,
            "unit": "iter/sec",
            "range": "stddev: 0.005914812813458328",
            "extra": "mean: 143.69947399999697 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.372965814275748,
            "unit": "iter/sec",
            "range": "stddev: 0.003631550360296241",
            "extra": "mean: 87.92781199999429 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 46.80314328034668,
            "unit": "iter/sec",
            "range": "stddev: 0.000526679992059381",
            "extra": "mean: 21.366086333349205 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 47.104769706504136,
            "unit": "iter/sec",
            "range": "stddev: 0.0008506597594115104",
            "extra": "mean: 21.229272666668447 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 7.566921818731376,
            "unit": "iter/sec",
            "range": "stddev: 0.0063466283112970845",
            "extra": "mean: 132.1541339999802 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.0424928418818915,
            "unit": "iter/sec",
            "range": "stddev: 0.012061937844307613",
            "extra": "mean: 959.239200333324 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8051123835537178,
            "unit": "iter/sec",
            "range": "stddev: 0.024420550625497372",
            "extra": "mean: 1.2420626243333384 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8698870957880211,
            "unit": "iter/sec",
            "range": "stddev: 0.014694996082449613",
            "extra": "mean: 1.1495744733333595 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 0.8324337078888551,
            "unit": "iter/sec",
            "range": "stddev: 0.47983592628891336",
            "extra": "mean: 1.2012968606666732 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 0.9377490523751062,
            "unit": "iter/sec",
            "range": "stddev: 0.49875956366383617",
            "extra": "mean: 1.0663833756666843 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2039155417097955,
            "unit": "iter/sec",
            "range": "stddev: 0.008432597510946733",
            "extra": "mean: 830.6230506666642 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0611653575619089,
            "unit": "iter/sec",
            "range": "stddev: 0.021221055010506733",
            "extra": "mean: 942.3602013333342 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "95845f397b7b8e8b57d0237c2b2c8bd7eaed150a",
          "message": "Merge pull request #499 from live-image-tracking-tools/unify-colormap-api\n\nWIP: Unify colormap api",
          "timestamp": "2026-09-25T16:01:22-04:00",
          "tree_id": "d955d2718fd9eede5a9dc490ee1ff8489798ad44",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/95845f397b7b8e8b57d0237c2b2c8bd7eaed150a"
        },
        "date": 1790366753553,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6523929448853463,
            "unit": "iter/sec",
            "range": "stddev: 0.1385567032940957",
            "extra": "mean: 377.01804399997246 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.48764546428845146,
            "unit": "iter/sec",
            "range": "stddev: 1.3877847049616994",
            "extra": "mean: 2.050670155333345 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.51371444757372,
            "unit": "iter/sec",
            "range": "stddev: 0.0016214775736128147",
            "extra": "mean: 181.3659393333372 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.34522497173502,
            "unit": "iter/sec",
            "range": "stddev: 0.007207908953340984",
            "extra": "mean: 187.08286466666854 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.255392657761913,
            "unit": "iter/sec",
            "range": "stddev: 0.0014423708344804738",
            "extra": "mean: 121.13294200001216 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.46573197930456,
            "unit": "iter/sec",
            "range": "stddev: 0.0011416270103022973",
            "extra": "mean: 24.71226766666253 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 42.03960938361674,
            "unit": "iter/sec",
            "range": "stddev: 0.001359402362115638",
            "extra": "mean: 23.787090666682314 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.322702274477365,
            "unit": "iter/sec",
            "range": "stddev: 0.000572495705591514",
            "extra": "mean: 30.93800733330454 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9296643109909037,
            "unit": "iter/sec",
            "range": "stddev: 0.27258520899141203",
            "extra": "mean: 1.0756570819999827 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7756153203240294,
            "unit": "iter/sec",
            "range": "stddev: 0.014945681777793662",
            "extra": "mean: 1.2892989266666746 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.910349490986452,
            "unit": "iter/sec",
            "range": "stddev: 0.01153655988628853",
            "extra": "mean: 1.0984792213333396 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.1301056638361275,
            "unit": "iter/sec",
            "range": "stddev: 0.014641126051424775",
            "extra": "mean: 884.8730096666486 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.3030012575660488,
            "unit": "iter/sec",
            "range": "stddev: 0.009476344464465632",
            "extra": "mean: 767.4589676666604 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2446005866131309,
            "unit": "iter/sec",
            "range": "stddev: 0.009727217448878714",
            "extra": "mean: 803.470615999989 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1010707176112742,
            "unit": "iter/sec",
            "range": "stddev: 0.005356115871284492",
            "extra": "mean: 908.2068789999767 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ee6f27c17e1b92be93edc77eebf262a7f84085f",
          "message": "download example geffs (#535)\n\n* download example geffs + test that all URL are live\n\n* add concepts from annieks sample-geff branch (download imaging data as well, open Track)\n\n* download progress bar\n\n* fix tests, confirmation window was hanging",
          "timestamp": "2026-09-25T21:06:51-07:00",
          "tree_id": "c58b8134d265b1744b5192a9a47cab6fcb160415",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/9ee6f27c17e1b92be93edc77eebf262a7f84085f"
        },
        "date": 1790395814162,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 4.04869586769126,
            "unit": "iter/sec",
            "range": "stddev: 0.11969317765678761",
            "extra": "mean: 246.99311400000093 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.7390168605615298,
            "unit": "iter/sec",
            "range": "stddev: 0.9489051947637756",
            "extra": "mean: 1.3531491003333354 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 9.16228431299376,
            "unit": "iter/sec",
            "range": "stddev: 0.0007057614080344394",
            "extra": "mean: 109.14308766666636 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.604569093877972,
            "unit": "iter/sec",
            "range": "stddev: 0.008657197162002552",
            "extra": "mean: 116.21732466666874 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 13.991170694511483,
            "unit": "iter/sec",
            "range": "stddev: 0.0003396974212017242",
            "extra": "mean: 71.47364733333461 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 57.06603213295959,
            "unit": "iter/sec",
            "range": "stddev: 0.0006491680717622297",
            "extra": "mean: 17.52355933333642 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 66.7010873922662,
            "unit": "iter/sec",
            "range": "stddev: 0.0005362478250716531",
            "extra": "mean: 14.992259333330557 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 55.44531076922502,
            "unit": "iter/sec",
            "range": "stddev: 0.0006224157795589752",
            "extra": "mean: 18.035790333328805 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.3653061703182834,
            "unit": "iter/sec",
            "range": "stddev: 0.2211973343399899",
            "extra": "mean: 732.436446666668 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.314430426415885,
            "unit": "iter/sec",
            "range": "stddev: 0.004251908119331781",
            "extra": "mean: 760.7857973333315 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.4722272102779408,
            "unit": "iter/sec",
            "range": "stddev: 0.010102007569688343",
            "extra": "mean: 679.2429816666754 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.8750975800780205,
            "unit": "iter/sec",
            "range": "stddev: 0.006129080428271944",
            "extra": "mean: 533.3055786666799 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.4398586132562519,
            "unit": "iter/sec",
            "range": "stddev: 0.40879960563667206",
            "extra": "mean: 694.5126353333345 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.9717023292837734,
            "unit": "iter/sec",
            "range": "stddev: 0.011798013544591463",
            "extra": "mean: 507.17594899999574 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.7251804288146015,
            "unit": "iter/sec",
            "range": "stddev: 0.03957687955424512",
            "extra": "mean: 579.6495156666689 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f84e2bae464d86b062a5a62c621ddd22f7cd441d",
          "message": "Merge pull request #513 from live-image-tracking-tools/napari_0.9_compatibility\n\nNapari 0.9 compatibility",
          "timestamp": "2026-09-26T07:33:38-04:00",
          "tree_id": "6fd3e123c32c8ee7c5bff8e096afb0d2f4b06394",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/f84e2bae464d86b062a5a62c621ddd22f7cd441d"
        },
        "date": 1790422680970,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.4124547317947718,
            "unit": "iter/sec",
            "range": "stddev: 0.17226208913948476",
            "extra": "mean: 414.5155499999949 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4700843979515298,
            "unit": "iter/sec",
            "range": "stddev: 1.47549559978258",
            "extra": "mean: 2.127277578999994 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.0021889382840605,
            "unit": "iter/sec",
            "range": "stddev: 0.000770376294164846",
            "extra": "mean: 166.60588499999562 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.900172352491314,
            "unit": "iter/sec",
            "range": "stddev: 0.005796525471135982",
            "extra": "mean: 169.4865743333338 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.476197379852534,
            "unit": "iter/sec",
            "range": "stddev: 0.001622724076052745",
            "extra": "mean: 117.9774319999846 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 41.99529795447794,
            "unit": "iter/sec",
            "range": "stddev: 0.0008768745359790506",
            "extra": "mean: 23.812189666661727 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 42.73003017381354,
            "unit": "iter/sec",
            "range": "stddev: 0.0011134626271013352",
            "extra": "mean: 23.402744999998504 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.988363025059336,
            "unit": "iter/sec",
            "range": "stddev: 0.0002332660864690242",
            "extra": "mean: 30.31371999999995 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9380402678098989,
            "unit": "iter/sec",
            "range": "stddev: 0.3370244158424945",
            "extra": "mean: 1.0660523159999968 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8197333820289898,
            "unit": "iter/sec",
            "range": "stddev: 0.012190996768701466",
            "extra": "mean: 1.2199088410000059 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9123697938857721,
            "unit": "iter/sec",
            "range": "stddev: 0.025771280385464602",
            "extra": "mean: 1.0960468076666718 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.1207220711887969,
            "unit": "iter/sec",
            "range": "stddev: 0.017124813634202183",
            "extra": "mean: 892.2818830000002 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.2975199842697902,
            "unit": "iter/sec",
            "range": "stddev: 0.013745113110558774",
            "extra": "mean: 770.701039000007 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2611921311166212,
            "unit": "iter/sec",
            "range": "stddev: 0.009851710868093244",
            "extra": "mean: 792.9006019999747 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0955286643924718,
            "unit": "iter/sec",
            "range": "stddev: 0.0035662239452769937",
            "extra": "mean: 912.8013100000013 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c382d89c810218344fc828e952ac83e5d4ec40af",
          "message": "Merge pull request #523 from live-image-tracking-tools/update_tutorial\n\nUpdate tutorial",
          "timestamp": "2026-09-26T07:37:02-04:00",
          "tree_id": "164aa3cb55aef942bd2cddbc63becec67cf352fa",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/c382d89c810218344fc828e952ac83e5d4ec40af"
        },
        "date": 1790422843074,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.37500925638469,
            "unit": "iter/sec",
            "range": "stddev: 0.1444222255986794",
            "extra": "mean: 296.29548366667296 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6217442902969568,
            "unit": "iter/sec",
            "range": "stddev: 1.1371334847770291",
            "extra": "mean: 1.6083782603333294 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.783329136389469,
            "unit": "iter/sec",
            "range": "stddev: 0.0009308501450886381",
            "extra": "mean: 128.47972666666388 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 7.47886860633025,
            "unit": "iter/sec",
            "range": "stddev: 0.010074426963914257",
            "extra": "mean: 133.71006399999885 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.66163477492018,
            "unit": "iter/sec",
            "range": "stddev: 0.0024735180773958454",
            "extra": "mean: 85.75127066666728 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 52.08824463986986,
            "unit": "iter/sec",
            "range": "stddev: 0.002986244326769101",
            "extra": "mean: 19.19818966666753 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 58.105225774796466,
            "unit": "iter/sec",
            "range": "stddev: 0.0006432979015715905",
            "extra": "mean: 17.210156000009153 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 51.11322560846613,
            "unit": "iter/sec",
            "range": "stddev: 0.00011169280762853962",
            "extra": "mean: 19.56440799999844 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.2124381331618745,
            "unit": "iter/sec",
            "range": "stddev: 0.30339006443948247",
            "extra": "mean: 824.7843519999947 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.115264547533346,
            "unit": "iter/sec",
            "range": "stddev: 0.0068907253710005535",
            "extra": "mean: 896.6482456666635 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.2800522064684128,
            "unit": "iter/sec",
            "range": "stddev: 0.009555712669936073",
            "extra": "mean: 781.2181370000056 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_edge[large]",
            "value": 1.6065745382852683,
            "unit": "iter/sec",
            "range": "stddev: 0.01349082236863496",
            "extra": "mean: 622.4423306666628 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_create_edge[large]",
            "value": 1.8383687481990048,
            "unit": "iter/sec",
            "range": "stddev: 0.003350780039322661",
            "extra": "mean: 543.9605089999873 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.742024152001216,
            "unit": "iter/sec",
            "range": "stddev: 0.0012950913853707587",
            "extra": "mean: 574.0448539999932 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.5554018781630883,
            "unit": "iter/sec",
            "range": "stddev: 0.0050457191329960375",
            "extra": "mean: 642.9206586666775 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8976a33ffdee222370bb59214ef87286ff141fa3",
          "message": "Merge pull request #497 from live-image-tracking-tools/UserConnectNodes\n\nReplace Add and Break buttons with Connect/Disconnect",
          "timestamp": "2026-09-26T07:46:59-04:00",
          "tree_id": "2f50021849b29828d651f931baed8782c3b49aff",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/8976a33ffdee222370bb59214ef87286ff141fa3"
        },
        "date": 1790423459929,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.653007930072427,
            "unit": "iter/sec",
            "range": "stddev: 0.15506530413409578",
            "extra": "mean: 376.93064866666265 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4897761149398333,
            "unit": "iter/sec",
            "range": "stddev: 1.3874373631678916",
            "extra": "mean: 2.0417492186666664 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.481896690353056,
            "unit": "iter/sec",
            "range": "stddev: 0.001351900847951434",
            "extra": "mean: 182.41861466666856 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.430007389371138,
            "unit": "iter/sec",
            "range": "stddev: 0.006654399975878855",
            "extra": "mean: 184.161812000004 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.169732199365173,
            "unit": "iter/sec",
            "range": "stddev: 0.0009955745804105754",
            "extra": "mean: 122.40303299999293 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.91300033225664,
            "unit": "iter/sec",
            "range": "stddev: 0.00113465634214643",
            "extra": "mean: 24.44210866665723 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 42.43759389140571,
            "unit": "iter/sec",
            "range": "stddev: 0.0004878070300170772",
            "extra": "mean: 23.564012666668077 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.1984539170122,
            "unit": "iter/sec",
            "range": "stddev: 0.0004574998966330381",
            "extra": "mean: 30.121884666669985 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.952480490220686,
            "unit": "iter/sec",
            "range": "stddev: 0.2736532981492542",
            "extra": "mean: 1.0498902709999907 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8121171697596021,
            "unit": "iter/sec",
            "range": "stddev: 0.007098478938352139",
            "extra": "mean: 1.2313494126666644 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9366528554476484,
            "unit": "iter/sec",
            "range": "stddev: 0.0019127996683202468",
            "extra": "mean: 1.0676314006666605 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1927.0830322228744,
            "unit": "iter/sec",
            "range": "stddev: 0.000025957242661964804",
            "extra": "mean: 518.9190000010058 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2008.7850867927148,
            "unit": "iter/sec",
            "range": "stddev: 0.00001296383589959787",
            "extra": "mean: 497.8133333300624 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9640826778884226,
            "unit": "iter/sec",
            "range": "stddev: 0.43158272602271475",
            "extra": "mean: 1.0372554376666585 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.132429495225559,
            "unit": "iter/sec",
            "range": "stddev: 0.007973436126477699",
            "extra": "mean: 883.0571830000054 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56d161921fbcc60a45340b42e4c47ab964d08579",
          "message": "Merge pull request #491 from live-image-tracking-tools/sql-io\n\nimport/export SQL database",
          "timestamp": "2026-09-26T07:51:24-04:00",
          "tree_id": "fe8cf57936dce492b47f05d498ad49530ecc625a",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/56d161921fbcc60a45340b42e4c47ab964d08579"
        },
        "date": 1790423734885,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5829853215504666,
            "unit": "iter/sec",
            "range": "stddev: 0.13953282096689087",
            "extra": "mean: 387.1489286666711 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4761790998182772,
            "unit": "iter/sec",
            "range": "stddev: 1.4120046474053085",
            "extra": "mean: 2.1000501710000017 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.319145625850821,
            "unit": "iter/sec",
            "range": "stddev: 0.0034470704853465264",
            "extra": "mean: 188.0001170000014 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.299897434618324,
            "unit": "iter/sec",
            "range": "stddev: 0.005156014791891065",
            "extra": "mean: 188.6828966666627 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.122606895557633,
            "unit": "iter/sec",
            "range": "stddev: 0.001352384302183143",
            "extra": "mean: 123.1131843333344 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 39.19729480130377,
            "unit": "iter/sec",
            "range": "stddev: 0.001015050438342918",
            "extra": "mean: 25.51196466667231 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.55955878869906,
            "unit": "iter/sec",
            "range": "stddev: 0.0020133483060330963",
            "extra": "mean: 22.957073666674432 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.723784490838916,
            "unit": "iter/sec",
            "range": "stddev: 0.0006755908778997045",
            "extra": "mean: 30.558812666669155 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9854353224327342,
            "unit": "iter/sec",
            "range": "stddev: 0.2561815921845349",
            "extra": "mean: 1.0147799426666684 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.834709433914897,
            "unit": "iter/sec",
            "range": "stddev: 0.0037176926836119365",
            "extra": "mean: 1.1980216820000085 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9625471646907556,
            "unit": "iter/sec",
            "range": "stddev: 0.0027373222226912005",
            "extra": "mean: 1.0389101299999954 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 2031.2281007636966,
            "unit": "iter/sec",
            "range": "stddev: 0.00001354531730374107",
            "extra": "mean: 492.31300001414036 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2102.1122023981547,
            "unit": "iter/sec",
            "range": "stddev: 0.0000029076456058262553",
            "extra": "mean: 475.7119999870459 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9862343558599903,
            "unit": "iter/sec",
            "range": "stddev: 0.4050144862713718",
            "extra": "mean: 1.0139577820000056 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1327709293571204,
            "unit": "iter/sec",
            "range": "stddev: 0.01860866975875087",
            "extra": "mean: 882.7910163333096 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a2fbf7d2478c50056962951ced09eac106d8ef5",
          "message": "Merge pull request #536 from live-image-tracking-tools/deploy-workflow\n\nUpdate deploy.yml to not use token anymore",
          "timestamp": "2026-09-26T08:10:57-04:00",
          "tree_id": "117f8ae56b00b18f2e3d556225bc48b62f72802e",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/6a2fbf7d2478c50056962951ced09eac106d8ef5"
        },
        "date": 1790424891931,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.901119549674148,
            "unit": "iter/sec",
            "range": "stddev: 0.1615972947753904",
            "extra": "mean: 344.694516333296 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5957644043879913,
            "unit": "iter/sec",
            "range": "stddev: 1.1262411253682778",
            "extra": "mean: 1.6785158573333472 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.514342908094851,
            "unit": "iter/sec",
            "range": "stddev: 0.0006009741511087947",
            "extra": "mean: 133.07883500002995 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 7.351570018568485,
            "unit": "iter/sec",
            "range": "stddev: 0.006198085921715542",
            "extra": "mean: 136.02536566668277 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.810978643958315,
            "unit": "iter/sec",
            "range": "stddev: 0.0009703986329584715",
            "extra": "mean: 92.49856399992495 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 48.99733967296892,
            "unit": "iter/sec",
            "range": "stddev: 0.0008101761362530796",
            "extra": "mean: 20.4092713333921 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 50.55918287742638,
            "unit": "iter/sec",
            "range": "stddev: 0.0012953684737972125",
            "extra": "mean: 19.77880066662389 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 41.46610777351443,
            "unit": "iter/sec",
            "range": "stddev: 0.0005512023090832875",
            "extra": "mean: 24.116080666696387 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.0763226678750977,
            "unit": "iter/sec",
            "range": "stddev: 0.3209306732807297",
            "extra": "mean: 929.089417000038 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.9599599458632218,
            "unit": "iter/sec",
            "range": "stddev: 0.025850207900649583",
            "extra": "mean: 1.0417101300000315 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.129258601315801,
            "unit": "iter/sec",
            "range": "stddev: 0.02560135645121177",
            "extra": "mean: 885.53675733336 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1953.4607512912594,
            "unit": "iter/sec",
            "range": "stddev: 0.000015912390295981694",
            "extra": "mean: 511.91199994112446 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2124.859582221359,
            "unit": "iter/sec",
            "range": "stddev: 0.000004888129472334811",
            "extra": "mean: 470.6193333277042 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.0758656858923623,
            "unit": "iter/sec",
            "range": "stddev: 0.49742257857577327",
            "extra": "mean: 929.484054666697 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.3826647422559377,
            "unit": "iter/sec",
            "range": "stddev: 0.012299166408297526",
            "extra": "mean: 723.241122333396 msec\nrounds: 3"
          }
        ]
      }
    ],
    "napari_track_edit benchmarks (pytest-benchmark)": [
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b74f05a27d916a6ec3602c308fdbc9abcecffd67",
          "message": "Update deploy.yml with correct permissions for pypi",
          "timestamp": "2026-09-26T08:31:37-04:00",
          "tree_id": "17b51189e366c5cd36ed199644b81e28d0b30c58",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/b74f05a27d916a6ec3602c308fdbc9abcecffd67"
        },
        "date": 1790426144987,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.8584476071861906,
            "unit": "iter/sec",
            "range": "stddev: 0.10905153900496861",
            "extra": "mean: 259.1715896666689 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6682145662569333,
            "unit": "iter/sec",
            "range": "stddev: 1.0610381879965907",
            "extra": "mean: 1.4965252936666644 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.976544237826626,
            "unit": "iter/sec",
            "range": "stddev: 0.00022411549441208432",
            "extra": "mean: 125.36757399999962 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 7.33184608953499,
            "unit": "iter/sec",
            "range": "stddev: 0.009685642854072734",
            "extra": "mean: 136.39129733333277 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.931277037391807,
            "unit": "iter/sec",
            "range": "stddev: 0.000515885530459132",
            "extra": "mean: 83.81332500000364 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 58.1354890592597,
            "unit": "iter/sec",
            "range": "stddev: 0.000634009836159022",
            "extra": "mean: 17.201197000005664 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 59.445782216740795,
            "unit": "iter/sec",
            "range": "stddev: 0.0007590142141510341",
            "extra": "mean: 16.822051333330517 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 49.79274103494907,
            "unit": "iter/sec",
            "range": "stddev: 0.00021149443039077963",
            "extra": "mean: 20.08324866667029 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.318643692994864,
            "unit": "iter/sec",
            "range": "stddev: 0.2268453416688687",
            "extra": "mean: 758.3549713333326 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.149317660582872,
            "unit": "iter/sec",
            "range": "stddev: 0.005266272670141545",
            "extra": "mean: 870.0814703333227 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.3153692259086853,
            "unit": "iter/sec",
            "range": "stddev: 0.008122508700859163",
            "extra": "mean: 760.2428126666704 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 2211.9293775366914,
            "unit": "iter/sec",
            "range": "stddev: 0.00002407294553127412",
            "extra": "mean: 452.09399999635025 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2586.3005384308517,
            "unit": "iter/sec",
            "range": "stddev: 0.00004438016498511087",
            "extra": "mean: 386.6526666721863 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2681455614217767,
            "unit": "iter/sec",
            "range": "stddev: 0.4005265995555878",
            "extra": "mean: 788.5530103333357 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.6159099581532708,
            "unit": "iter/sec",
            "range": "stddev: 0.0060598921516617395",
            "extra": "mean: 618.8463626666684 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54451467e8393136d5f6cd2dcca60e5c26089c31",
          "message": "Merge pull request #495 from live-image-tracking-tools/rename-napari-track-edit-package\n\nRename napari track edit package",
          "timestamp": "2026-09-26T08:18:40-04:00",
          "tree_id": "d9be927f9ffe81394d141b86d7543286553734fd",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/54451467e8393136d5f6cd2dcca60e5c26089c31"
        },
        "date": 1790426161933,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.4683386083292542,
            "unit": "iter/sec",
            "range": "stddev: 0.18069855128523",
            "extra": "mean: 405.1308020000022 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.48219886338700746,
            "unit": "iter/sec",
            "range": "stddev: 1.3986981667278269",
            "extra": "mean: 2.0738331753333292 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.932401413054603,
            "unit": "iter/sec",
            "range": "stddev: 0.0008683729401559583",
            "extra": "mean: 168.5658016666641 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.800105164026651,
            "unit": "iter/sec",
            "range": "stddev: 0.005533676188788469",
            "extra": "mean: 172.41066700000354 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.523085266521798,
            "unit": "iter/sec",
            "range": "stddev: 0.0013823298180783079",
            "extra": "mean: 117.3284049999997 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.401193004118056,
            "unit": "iter/sec",
            "range": "stddev: 0.0012299853815316217",
            "extra": "mean: 24.751744333343595 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 41.449753772575775,
            "unit": "iter/sec",
            "range": "stddev: 0.002015337129036872",
            "extra": "mean: 24.12559566666535 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 31.718586274274063,
            "unit": "iter/sec",
            "range": "stddev: 0.0003379218155705611",
            "extra": "mean: 31.527256333333753 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9114651271507019,
            "unit": "iter/sec",
            "range": "stddev: 0.35886807656884945",
            "extra": "mean: 1.097134679333332 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8004524347135142,
            "unit": "iter/sec",
            "range": "stddev: 0.011053384543423047",
            "extra": "mean: 1.249293470333318 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9477750808114802,
            "unit": "iter/sec",
            "range": "stddev: 0.01827473373871316",
            "extra": "mean: 1.0551026506666592 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1734.4298784382618,
            "unit": "iter/sec",
            "range": "stddev: 0.00001955874644305729",
            "extra": "mean: 576.5583333356972 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1828.5290763671248,
            "unit": "iter/sec",
            "range": "stddev: 0.000012035614079793326",
            "extra": "mean: 546.8876666630725 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.901994088211085,
            "unit": "iter/sec",
            "range": "stddev: 0.5464079835382242",
            "extra": "mean: 1.108654716333329 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1480546794181532,
            "unit": "iter/sec",
            "range": "stddev: 0.014538532636338116",
            "extra": "mean: 871.0386516666707 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "32863964+AnniekStok@users.noreply.github.com",
            "name": "Anniek Stokkermans",
            "username": "AnniekStok"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f763f64a460395586d4e336a97bb2117bffc9565",
          "message": "Merge pull request #537 from live-image-tracking-tools/revert_motile_version\n\nrevert to using motile<1",
          "timestamp": "2026-09-26T16:01:36+02:00",
          "tree_id": "64bd2188964f08ce7f8076179666add58bfde412",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/f763f64a460395586d4e336a97bb2117bffc9565"
        },
        "date": 1790431545996,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.768060021225764,
            "unit": "iter/sec",
            "range": "stddev: 0.14142767612112403",
            "extra": "mean: 361.2638426666687 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4928860630736489,
            "unit": "iter/sec",
            "range": "stddev: 1.373006888282315",
            "extra": "mean: 2.028866455999946 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.483582369160282,
            "unit": "iter/sec",
            "range": "stddev: 0.0004968509007332793",
            "extra": "mean: 182.3625383333365 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.399418986881339,
            "unit": "iter/sec",
            "range": "stddev: 0.006454778856602685",
            "extra": "mean: 185.2051123333164 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.24452276160611,
            "unit": "iter/sec",
            "range": "stddev: 0.0006557724933015369",
            "extra": "mean: 121.29264833337554 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 43.27795918455627,
            "unit": "iter/sec",
            "range": "stddev: 0.0005907490033393772",
            "extra": "mean: 23.106450000000223 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 44.44850407452503,
            "unit": "iter/sec",
            "range": "stddev: 0.0013758502499562396",
            "extra": "mean: 22.497944999978852 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.475885930059206,
            "unit": "iter/sec",
            "range": "stddev: 0.0003183308232029312",
            "extra": "mean: 29.872249000050033 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9637975489340331,
            "unit": "iter/sec",
            "range": "stddev: 0.2658085943833466",
            "extra": "mean: 1.0375622983333035 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8218614494643084,
            "unit": "iter/sec",
            "range": "stddev: 0.008744440699494966",
            "extra": "mean: 1.2167500990000235 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9402417007254766,
            "unit": "iter/sec",
            "range": "stddev: 0.0024004786100148344",
            "extra": "mean: 1.063556316666677 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1880.1292274807045,
            "unit": "iter/sec",
            "range": "stddev: 0.000022685687631748963",
            "extra": "mean: 531.8783333526275 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2034.2292983941686,
            "unit": "iter/sec",
            "range": "stddev: 0.000018600102621583314",
            "extra": "mean: 491.5866666503158 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9779441788191694,
            "unit": "iter/sec",
            "range": "stddev: 0.4078178529257545",
            "extra": "mean: 1.0225532516666362 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.147066291909336,
            "unit": "iter/sec",
            "range": "stddev: 0.008072664027430117",
            "extra": "mean: 871.789195666679 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7d1319bd6194fb2914c1f5d670734149e46a47c",
          "message": "Merge pull request #538 from live-image-tracking-tools/fix_widget_sizing\n\nFix widget sizing and get rid of harmless warnings",
          "timestamp": "2026-09-27T10:37:39-04:00",
          "tree_id": "e12ff33fe1a66ab6e4524008a76eee4e22a69014",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/a7d1319bd6194fb2914c1f5d670734149e46a47c"
        },
        "date": 1790520124893,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.482457685870102,
            "unit": "iter/sec",
            "range": "stddev: 0.15949721522326446",
            "extra": "mean: 402.8266043332375 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4623310160391133,
            "unit": "iter/sec",
            "range": "stddev: 1.4663750520471475",
            "extra": "mean: 2.1629524416665995 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.319734050323661,
            "unit": "iter/sec",
            "range": "stddev: 0.0010829947806025172",
            "extra": "mean: 187.97932199997072 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.188589713558347,
            "unit": "iter/sec",
            "range": "stddev: 0.006079393212369994",
            "extra": "mean: 192.73059833327957 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 7.999921920758322,
            "unit": "iter/sec",
            "range": "stddev: 0.0006663811658078828",
            "extra": "mean: 125.00122000005831 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 38.13066887054705,
            "unit": "iter/sec",
            "range": "stddev: 0.0010836776358050205",
            "extra": "mean: 26.225608666739692 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 38.41397063863313,
            "unit": "iter/sec",
            "range": "stddev: 0.000932776929074731",
            "extra": "mean: 26.032195666706077 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.3261628803315,
            "unit": "iter/sec",
            "range": "stddev: 0.0005441627015651936",
            "extra": "mean: 30.934695333371565 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.8681986571026674,
            "unit": "iter/sec",
            "range": "stddev: 0.3231253510592013",
            "extra": "mean: 1.151810120666596 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7347203829637283,
            "unit": "iter/sec",
            "range": "stddev: 0.014623197673196815",
            "extra": "mean: 1.361062008333268 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8609930678374711,
            "unit": "iter/sec",
            "range": "stddev: 0.021950663430770134",
            "extra": "mean: 1.1614495369999531 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1776.1547670715413,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037918086621616073",
            "extra": "mean: 563.0139999842262 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1900.2303081006498,
            "unit": "iter/sec",
            "range": "stddev: 0.000010839377786129822",
            "extra": "mean: 526.2519999481204 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.8742534809995378,
            "unit": "iter/sec",
            "range": "stddev: 0.4854796566187482",
            "extra": "mean: 1.1438330206666099 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0459922364483518,
            "unit": "iter/sec",
            "range": "stddev: 0.00782237242366005",
            "extra": "mean: 956.0300403332652 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d90a64dcf5c71fbec83862a6075b2dc6d089287d",
          "message": "Merge pull request #540 from live-image-tracking-tools/remove_zenodo_test\n\nExclude download tests from normal test workflow",
          "timestamp": "2026-09-27T13:56:01-04:00",
          "tree_id": "f6a32d1f71b02e3573f797cf38646d349fd858c1",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/d90a64dcf5c71fbec83862a6075b2dc6d089287d"
        },
        "date": 1790532010778,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.71067459644283,
            "unit": "iter/sec",
            "range": "stddev: 0.14654597542204842",
            "extra": "mean: 368.9118573333303 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4943563768479817,
            "unit": "iter/sec",
            "range": "stddev: 1.345464770616073",
            "extra": "mean: 2.022832205333335 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.510292158592289,
            "unit": "iter/sec",
            "range": "stddev: 0.0016159061847624658",
            "extra": "mean: 181.4785806666682 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.408131532450447,
            "unit": "iter/sec",
            "range": "stddev: 0.006584625405894148",
            "extra": "mean: 184.90674533333618 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.199575771988343,
            "unit": "iter/sec",
            "range": "stddev: 0.0005136468900778817",
            "extra": "mean: 121.95752900000419 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 45.17529301185579,
            "unit": "iter/sec",
            "range": "stddev: 0.0004324912599099788",
            "extra": "mean: 22.13599366666112 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 44.98240333362001,
            "unit": "iter/sec",
            "range": "stddev: 0.0011628291270937296",
            "extra": "mean: 22.230915333343166 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.10703570859164,
            "unit": "iter/sec",
            "range": "stddev: 0.0006037202226744573",
            "extra": "mean: 30.20505999999538 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9473669092544954,
            "unit": "iter/sec",
            "range": "stddev: 0.24495515257766848",
            "extra": "mean: 1.0555572399999942 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7886909621860678,
            "unit": "iter/sec",
            "range": "stddev: 0.02402739569706212",
            "extra": "mean: 1.267923747000007 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.910723424710012,
            "unit": "iter/sec",
            "range": "stddev: 0.01359331309634907",
            "extra": "mean: 1.0980281970000003 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1875.5474254169778,
            "unit": "iter/sec",
            "range": "stddev: 0.00004933729017546718",
            "extra": "mean: 533.1776666632019 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2083.0324509221637,
            "unit": "iter/sec",
            "range": "stddev: 0.000016422370722779894",
            "extra": "mean: 480.0693333208983 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9837807397889176,
            "unit": "iter/sec",
            "range": "stddev: 0.39182631191610406",
            "extra": "mean: 1.0164866616666661 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1369088306578494,
            "unit": "iter/sec",
            "range": "stddev: 0.008309470519034742",
            "extra": "mean: 879.5780039999954 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a0f45f9f5598f81fd2bf2dc52942ae50e94c6ffd",
          "message": "Merge pull request #539 from live-image-tracking-tools/update_docs_sep2026\n\nUpdate docs for I2K",
          "timestamp": "2026-09-27T14:14:04-04:00",
          "tree_id": "f442614e63fa93fb93bc9b9ecd73797b81d3230d",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/a0f45f9f5598f81fd2bf2dc52942ae50e94c6ffd"
        },
        "date": 1790533090350,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.7642407711465964,
            "unit": "iter/sec",
            "range": "stddev: 0.13721943001036757",
            "extra": "mean: 361.7629876666655 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5006359686346307,
            "unit": "iter/sec",
            "range": "stddev: 1.3420362036812283",
            "extra": "mean: 1.9974593569999968 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.50797106136234,
            "unit": "iter/sec",
            "range": "stddev: 0.0012215716903727204",
            "extra": "mean: 181.55505700000182 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.44468380565061,
            "unit": "iter/sec",
            "range": "stddev: 0.006113926339906615",
            "extra": "mean: 183.66539466666154 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.324202053644619,
            "unit": "iter/sec",
            "range": "stddev: 0.0006897579314171404",
            "extra": "mean: 120.13163466667247 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 42.119464363403644,
            "unit": "iter/sec",
            "range": "stddev: 0.002303432989800845",
            "extra": "mean: 23.74199233333248 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 45.34100333837257,
            "unit": "iter/sec",
            "range": "stddev: 0.0007239618688899939",
            "extra": "mean: 22.055091999997483 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.159782401082445,
            "unit": "iter/sec",
            "range": "stddev: 0.0007086842371772712",
            "extra": "mean: 30.15701333333709 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9618195286336705,
            "unit": "iter/sec",
            "range": "stddev: 0.25234098432157576",
            "extra": "mean: 1.0396960866666614 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8186781650400645,
            "unit": "iter/sec",
            "range": "stddev: 0.0022048811375212606",
            "extra": "mean: 1.2214812153333316 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9472916424667098,
            "unit": "iter/sec",
            "range": "stddev: 0.004609455818683185",
            "extra": "mean: 1.0556411090000115 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1944.1485018857138,
            "unit": "iter/sec",
            "range": "stddev: 0.00003691731123927904",
            "extra": "mean: 514.3639999876845 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2153.4088461963097,
            "unit": "iter/sec",
            "range": "stddev: 0.000008451772824333555",
            "extra": "mean: 464.38000000155927 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9951868989807026,
            "unit": "iter/sec",
            "range": "stddev: 0.4000860266923334",
            "extra": "mean: 1.0048363789999921 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1453617947227943,
            "unit": "iter/sec",
            "range": "stddev: 0.010960051595174752",
            "extra": "mean: 873.0865693333385 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8b47b44d616d4500ca25cdacac800871ee6d2b5c",
          "message": "move elements in getting-started widget into one scrollable element (#541)",
          "timestamp": "2026-09-28T01:44:19-05:00",
          "tree_id": "42baec36122a4d4c1628495bbc0a2250f681dd78",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/8b47b44d616d4500ca25cdacac800871ee6d2b5c"
        },
        "date": 1790578102328,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6465717251170364,
            "unit": "iter/sec",
            "range": "stddev: 0.14291117708065565",
            "extra": "mean: 377.84730733333066 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4895555801470211,
            "unit": "iter/sec",
            "range": "stddev: 1.3575926597610921",
            "extra": "mean: 2.0426689849999966 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.462288337646968,
            "unit": "iter/sec",
            "range": "stddev: 0.003044637806687829",
            "extra": "mean: 183.07345533333338 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.390607517585986,
            "unit": "iter/sec",
            "range": "stddev: 0.006686059247973584",
            "extra": "mean: 185.5078480000003 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.320359258468997,
            "unit": "iter/sec",
            "range": "stddev: 0.0007080947478285384",
            "extra": "mean: 120.1871179999993 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 43.157755117721486,
            "unit": "iter/sec",
            "range": "stddev: 0.0009570676019141182",
            "extra": "mean: 23.170806666665083 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.85253334403063,
            "unit": "iter/sec",
            "range": "stddev: 0.0012210275850412318",
            "extra": "mean: 22.803699666672134 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.17922284769317,
            "unit": "iter/sec",
            "range": "stddev: 0.00028536548474795975",
            "extra": "mean: 30.139343666680436 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.963234844988151,
            "unit": "iter/sec",
            "range": "stddev: 0.27239525142367077",
            "extra": "mean: 1.038168423000002 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8192456819851218,
            "unit": "iter/sec",
            "range": "stddev: 0.01371344897513004",
            "extra": "mean: 1.2206350573333395 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.940094777040017,
            "unit": "iter/sec",
            "range": "stddev: 0.002469574549883698",
            "extra": "mean: 1.0637225356666704 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1888.4956621142294,
            "unit": "iter/sec",
            "range": "stddev: 0.000034998327492976964",
            "extra": "mean: 529.5220000031501 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2009.728425379164,
            "unit": "iter/sec",
            "range": "stddev: 0.00000816659919093228",
            "extra": "mean: 497.5796666712995 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9542817583443142,
            "unit": "iter/sec",
            "range": "stddev: 0.43086968459214864",
            "extra": "mean: 1.0479085356666644 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.1138695628786262,
            "unit": "iter/sec",
            "range": "stddev: 0.01799093335569209",
            "extra": "mean: 897.7711873333286 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "728939164fa3bd23ae082e9515530732737b43b6",
          "message": "Merge pull request #542 from live-image-tracking-tools/fix_ortho_view_widget_deleted\n\nVisualization widget bug fixes",
          "timestamp": "2026-09-28T08:37:16-04:00",
          "tree_id": "26a40461a6dc7cea3d129b6011c80349e75d5aa1",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/728939164fa3bd23ae082e9515530732737b43b6"
        },
        "date": 1790599278088,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.6047593868889627,
            "unit": "iter/sec",
            "range": "stddev: 0.14516039725330698",
            "extra": "mean: 277.4110260000005 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6858792380249191,
            "unit": "iter/sec",
            "range": "stddev: 0.9726427590544785",
            "extra": "mean: 1.4579826076666695 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.98845085634355,
            "unit": "iter/sec",
            "range": "stddev: 0.000296109601272406",
            "extra": "mean: 111.25387633334564 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.538300866686253,
            "unit": "iter/sec",
            "range": "stddev: 0.008276394762819527",
            "extra": "mean: 117.11932099999937 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 13.832667421039265,
            "unit": "iter/sec",
            "range": "stddev: 0.0008859653494537246",
            "extra": "mean: 72.29263666666459 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 65.75922155813456,
            "unit": "iter/sec",
            "range": "stddev: 0.00046719006017356815",
            "extra": "mean: 15.2069926666627 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 66.19730424278009,
            "unit": "iter/sec",
            "range": "stddev: 0.00008479333637818933",
            "extra": "mean: 15.106355333330157 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 56.86767284916403,
            "unit": "iter/sec",
            "range": "stddev: 0.0005580244694217288",
            "extra": "mean: 17.584682999995493 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.2861058659998454,
            "unit": "iter/sec",
            "range": "stddev: 0.2776367672018675",
            "extra": "mean: 777.5409680000015 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.2511560760339664,
            "unit": "iter/sec",
            "range": "stddev: 0.01671193788841729",
            "extra": "mean: 799.2607950000092 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.449045490502397,
            "unit": "iter/sec",
            "range": "stddev: 0.006135036266756671",
            "extra": "mean: 690.1094593333236 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1624.3197484231132,
            "unit": "iter/sec",
            "range": "stddev: 0.0000632680519349509",
            "extra": "mean: 615.642333334184 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1865.1067742559335,
            "unit": "iter/sec",
            "range": "stddev: 0.00001421952397088238",
            "extra": "mean: 536.162333332868 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.244646405527524,
            "unit": "iter/sec",
            "range": "stddev: 0.455197538553612",
            "extra": "mean: 803.4410379999978 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.7405956197413133,
            "unit": "iter/sec",
            "range": "stddev: 0.011511481312555139",
            "extra": "mean: 574.5159810000094 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e3d766adb9b4c6fe2a92b3fce9b47ff348d3d38",
          "message": "Merge pull request #543 from live-image-tracking-tools/fix_arrow_keys_in_tree_view\n\nfix flipped arrow keys in tree view",
          "timestamp": "2026-09-28T10:17:54-05:00",
          "tree_id": "5e2fc616171c77df037f692b58999d85e8b4c882",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/2e3d766adb9b4c6fe2a92b3fce9b47ff348d3d38"
        },
        "date": 1790608927512,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.589797760543381,
            "unit": "iter/sec",
            "range": "stddev: 0.14737412775208758",
            "extra": "mean: 386.13053699999494 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.47742378269274777,
            "unit": "iter/sec",
            "range": "stddev: 1.413128758892312",
            "extra": "mean: 2.0945751683333356 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 5.464862080798052,
            "unit": "iter/sec",
            "range": "stddev: 0.0008704266074152577",
            "extra": "mean: 182.98723466667374 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 5.131419019267565,
            "unit": "iter/sec",
            "range": "stddev: 0.006367564488232218",
            "extra": "mean: 194.87786833333587 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.019721178728142,
            "unit": "iter/sec",
            "range": "stddev: 0.0016217193283942991",
            "extra": "mean: 124.69261433333163 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 39.091306424421404,
            "unit": "iter/sec",
            "range": "stddev: 0.0007582141101708645",
            "extra": "mean: 25.581135333335208 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 40.05081968406849,
            "unit": "iter/sec",
            "range": "stddev: 0.0011789881680796064",
            "extra": "mean: 24.968278000007633 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 29.91380069107465,
            "unit": "iter/sec",
            "range": "stddev: 0.005087271614166815",
            "extra": "mean: 33.42938633332437 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.906697735095741,
            "unit": "iter/sec",
            "range": "stddev: 0.26860884794770384",
            "extra": "mean: 1.1029033836666713 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7440766897105164,
            "unit": "iter/sec",
            "range": "stddev: 0.042468220484598834",
            "extra": "mean: 1.343947490666655 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8791621429341959,
            "unit": "iter/sec",
            "range": "stddev: 0.009754566702282145",
            "extra": "mean: 1.1374466110000014 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1818.3427139691196,
            "unit": "iter/sec",
            "range": "stddev: 0.000015584407360275796",
            "extra": "mean: 549.9513333309854 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1931.2053167172908,
            "unit": "iter/sec",
            "range": "stddev: 0.00001833765803867879",
            "extra": "mean: 517.8113333386136 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9301329658466497,
            "unit": "iter/sec",
            "range": "stddev: 0.43257859274036325",
            "extra": "mean: 1.0751151036666613 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0818164086522535,
            "unit": "iter/sec",
            "range": "stddev: 0.008801115764476328",
            "extra": "mean: 924.3712629999928 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ae3c8e5a97ba53c67292f916bfcb24d8991a8f2",
          "message": "Merge pull request #524 from live-image-tracking-tools/dont-rebuild-track-graph\n\nDon't rebuild the napari track graph when visibility didn't change",
          "timestamp": "2026-09-28T10:19:36-05:00",
          "tree_id": "01a1ce1e6e0e89c5dd4ddc35b1b955da51ae53ad",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/9ae3c8e5a97ba53c67292f916bfcb24d8991a8f2"
        },
        "date": 1790609025207,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.703366496079832,
            "unit": "iter/sec",
            "range": "stddev: 0.13866135600110513",
            "extra": "mean: 369.9091489999991 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5208133022750474,
            "unit": "iter/sec",
            "range": "stddev: 1.3080339090407624",
            "extra": "mean: 1.9200738453333297 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.937481766130004,
            "unit": "iter/sec",
            "range": "stddev: 0.001226668594838332",
            "extra": "mean: 144.144522999999 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.57251247513265,
            "unit": "iter/sec",
            "range": "stddev: 0.010318031236673603",
            "extra": "mean: 152.1488173333315 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.55713629569367,
            "unit": "iter/sec",
            "range": "stddev: 0.0008008549733894853",
            "extra": "mean: 116.86152533333427 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 41.31653827069617,
            "unit": "iter/sec",
            "range": "stddev: 0.0008282506573082821",
            "extra": "mean: 24.203383000004425 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 40.83163478267704,
            "unit": "iter/sec",
            "range": "stddev: 0.0006204858779034222",
            "extra": "mean: 24.490814666677352 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 37.12738768087498,
            "unit": "iter/sec",
            "range": "stddev: 0.00028866698346142127",
            "extra": "mean: 26.934294666659753 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9861512041612039,
            "unit": "iter/sec",
            "range": "stddev: 0.27317214076709534",
            "extra": "mean: 1.014043278333342 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8313735899471593,
            "unit": "iter/sec",
            "range": "stddev: 0.014479285991800097",
            "extra": "mean: 1.2028286826666676 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9556007815639626,
            "unit": "iter/sec",
            "range": "stddev: 0.00876559662481861",
            "extra": "mean: 1.0464620993333351 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1915.0508956795434,
            "unit": "iter/sec",
            "range": "stddev: 0.0000380875024259075",
            "extra": "mean: 522.1793333305413 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2043.014999774154,
            "unit": "iter/sec",
            "range": "stddev: 0.000008441942095280123",
            "extra": "mean: 489.4726666767232 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9873003389559036,
            "unit": "iter/sec",
            "range": "stddev: 0.42958905243433637",
            "extra": "mean: 1.0128630170000008 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.157298843667513,
            "unit": "iter/sec",
            "range": "stddev: 0.006912550302386516",
            "extra": "mean: 864.081049999991 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67fd614ffdcc4d6bfc28ab4fc5858525634ed0c8",
          "message": "Merge pull request #548 from live-image-tracking-tools/fix-zip-error\n\nFix corrupted zips/downloads",
          "timestamp": "2026-09-30T22:30:42-05:00",
          "tree_id": "ad2760421e409b8f7142f04de05d3c60089ead51",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/67fd614ffdcc4d6bfc28ab4fc5858525634ed0c8"
        },
        "date": 1790825690188,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5649257540047605,
            "unit": "iter/sec",
            "range": "stddev: 0.1734038842624485",
            "extra": "mean: 389.874832999998 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5077302702862452,
            "unit": "iter/sec",
            "range": "stddev: 1.353269264419208",
            "extra": "mean: 1.9695496969999955 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.953179956196042,
            "unit": "iter/sec",
            "range": "stddev: 0.004650867341633059",
            "extra": "mean: 143.81908800000076 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.9931520886874905,
            "unit": "iter/sec",
            "range": "stddev: 0.005806981450113666",
            "extra": "mean: 142.99703299999086 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.841335653739769,
            "unit": "iter/sec",
            "range": "stddev: 0.0007324437070915881",
            "extra": "mean: 113.10508266666848 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 44.79471656472008,
            "unit": "iter/sec",
            "range": "stddev: 0.000884345655339255",
            "extra": "mean: 22.32406133333124 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 44.8768276929581,
            "unit": "iter/sec",
            "range": "stddev: 0.0006827721598749434",
            "extra": "mean: 22.283214999996897 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.90169634455841,
            "unit": "iter/sec",
            "range": "stddev: 0.0006875903082267267",
            "extra": "mean: 30.393569666671283 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9797538718691582,
            "unit": "iter/sec",
            "range": "stddev: 0.32629440116775177",
            "extra": "mean: 1.0206645043333349 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8539736319227745,
            "unit": "iter/sec",
            "range": "stddev: 0.0017450467030936435",
            "extra": "mean: 1.1709963430000034 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.0031896696439382,
            "unit": "iter/sec",
            "range": "stddev: 0.004103111027469954",
            "extra": "mean: 996.8204720000055 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1761.6985592775136,
            "unit": "iter/sec",
            "range": "stddev: 0.00003168068458185843",
            "extra": "mean: 567.6340000017414 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1932.7941696366631,
            "unit": "iter/sec",
            "range": "stddev: 0.000010380831573866928",
            "extra": "mean: 517.3856666734385 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9597948247370898,
            "unit": "iter/sec",
            "range": "stddev: 0.5179855153387453",
            "extra": "mean: 1.0418893436666774 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.2170533485996566,
            "unit": "iter/sec",
            "range": "stddev: 0.016957953413113482",
            "extra": "mean: 821.6566686666624 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5c38a2501ab0ba2608fbd6f3884f3bb4951389ab",
          "message": "Merge pull request #477 from live-image-tracking-tools/copy_nodes_from_source\n\nCopy nodes from source",
          "timestamp": "2026-09-30T22:34:07-05:00",
          "tree_id": "2c594000717c46b3a229a718c684eeb129b3f244",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/5c38a2501ab0ba2608fbd6f3884f3bb4951389ab"
        },
        "date": 1790825894178,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5258918735605502,
            "unit": "iter/sec",
            "range": "stddev: 0.17110561852084513",
            "extra": "mean: 395.8997653333351 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5012585893061128,
            "unit": "iter/sec",
            "range": "stddev: 1.3689947910691898",
            "extra": "mean: 1.9949782833333387 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.963180412599823,
            "unit": "iter/sec",
            "range": "stddev: 0.0011000551057651555",
            "extra": "mean: 143.61253633332657 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.435819595704346,
            "unit": "iter/sec",
            "range": "stddev: 0.016513690098554204",
            "extra": "mean: 155.38036533333846 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.816782446792214,
            "unit": "iter/sec",
            "range": "stddev: 0.0006688566037489176",
            "extra": "mean: 113.42006066666954 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 43.69964135267137,
            "unit": "iter/sec",
            "range": "stddev: 0.0005188406290309052",
            "extra": "mean: 22.883483000001092 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.90482037901548,
            "unit": "iter/sec",
            "range": "stddev: 0.0008581115662216721",
            "extra": "mean: 22.776542333332372 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.67232820757467,
            "unit": "iter/sec",
            "range": "stddev: 0.0010486403779539247",
            "extra": "mean: 30.60694033332349 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9672418711244802,
            "unit": "iter/sec",
            "range": "stddev: 0.32881852633054487",
            "extra": "mean: 1.0338675670000061 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8451452788380717,
            "unit": "iter/sec",
            "range": "stddev: 0.013466918925708699",
            "extra": "mean: 1.1832285230000064 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9840238160607541,
            "unit": "iter/sec",
            "range": "stddev: 0.0023496986951434245",
            "extra": "mean: 1.0162355663333453 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1721.8441179821755,
            "unit": "iter/sec",
            "range": "stddev: 0.000022863606759539928",
            "extra": "mean: 580.7726666754812 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1936.5733496602973,
            "unit": "iter/sec",
            "range": "stddev: 0.000009146616254165206",
            "extra": "mean: 516.3759999978387 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 0.9661816997710355,
            "unit": "iter/sec",
            "range": "stddev: 0.5198006868960401",
            "extra": "mean: 1.0350020086666707 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.2052477552703327,
            "unit": "iter/sec",
            "range": "stddev: 0.008545417890408202",
            "extra": "mean: 829.7049263333444 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac59f766a806b59e478a2f7ea2bfcff8a43c4729",
          "message": "Merge pull request #549 from live-image-tracking-tools/dependabot/github_actions/dependencies-6d1c06d137\n\nBump actions/cache from 5 to 6 in the dependencies group",
          "timestamp": "2026-10-08T08:55:20-04:00",
          "tree_id": "a1d0bfdbc107bef2f2b27a58bd22cc3aa4854924",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/ac59f766a806b59e478a2f7ea2bfcff8a43c4729"
        },
        "date": 1791464330705,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.1980843048606316,
            "unit": "iter/sec",
            "range": "stddev: 0.14659806564680017",
            "extra": "mean: 312.6871916666308 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6399824448889969,
            "unit": "iter/sec",
            "range": "stddev: 1.0516166328952927",
            "extra": "mean: 1.5625428603333755 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.974291195443648,
            "unit": "iter/sec",
            "range": "stddev: 0.0012433492114219782",
            "extra": "mean: 111.42941300007199 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.871245912728718,
            "unit": "iter/sec",
            "range": "stddev: 0.005232499435150861",
            "extra": "mean: 112.72373799999968 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.148039031694179,
            "unit": "iter/sec",
            "range": "stddev: 0.0005677257260768635",
            "extra": "mean: 89.70187466665418 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 57.81671257983793,
            "unit": "iter/sec",
            "range": "stddev: 0.0005868910027506353",
            "extra": "mean: 17.296037000013104 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 58.164382121795754,
            "unit": "iter/sec",
            "range": "stddev: 0.00010141242494609971",
            "extra": "mean: 17.192652333278602 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 41.289795207853864,
            "unit": "iter/sec",
            "range": "stddev: 0.0011117502878590518",
            "extra": "mean: 24.219059333328612 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.2218280305874383,
            "unit": "iter/sec",
            "range": "stddev: 0.2911293236864494",
            "extra": "mean: 818.4457836666373 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.134555396155151,
            "unit": "iter/sec",
            "range": "stddev: 0.004323028007024644",
            "extra": "mean: 881.4025330000277 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.2965683169694926,
            "unit": "iter/sec",
            "range": "stddev: 0.0008451014250063994",
            "extra": "mean: 771.2667253333242 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 2074.863854474741,
            "unit": "iter/sec",
            "range": "stddev: 0.000007010899717717631",
            "extra": "mean: 481.95933330437884 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2215.328448244642,
            "unit": "iter/sec",
            "range": "stddev: 0.00001732960466931311",
            "extra": "mean: 451.4003333421594 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.207741397233184,
            "unit": "iter/sec",
            "range": "stddev: 0.4508125002250586",
            "extra": "mean: 827.9918220000582 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.5740201807404381,
            "unit": "iter/sec",
            "range": "stddev: 0.005113236781575313",
            "extra": "mean: 635.3158696666696 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7cc55995dee02b7a4d680cdfc79c3aeb5a49c25a",
          "message": "Merge pull request #581 from live-image-tracking-tools/fix-ortho-test-deferred-delete\n\nadd qtbot.wait after .cleanup() - recommended by napari, and necessary since pyqt 6.12",
          "timestamp": "2026-10-29T11:55:51-04:00",
          "tree_id": "23dbe33e3583ea4bc48f441fb3922ea2d849ace8",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/7cc55995dee02b7a4d680cdfc79c3aeb5a49c25a"
        },
        "date": 1793289596104,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5865772654286006,
            "unit": "iter/sec",
            "range": "stddev: 0.14188225413492048",
            "extra": "mean: 386.61130033333774 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5064505397361676,
            "unit": "iter/sec",
            "range": "stddev: 1.3564877749068396",
            "extra": "mean: 1.974526476999993 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.060951284778772,
            "unit": "iter/sec",
            "range": "stddev: 0.001609313576243195",
            "extra": "mean: 141.62397666666968 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.759590121167145,
            "unit": "iter/sec",
            "range": "stddev: 0.012542652348151136",
            "extra": "mean: 147.93796400000284 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.664546652347914,
            "unit": "iter/sec",
            "range": "stddev: 0.0014070727056526432",
            "extra": "mean: 115.4128473333363 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 38.87392602681321,
            "unit": "iter/sec",
            "range": "stddev: 0.0006157567446325179",
            "extra": "mean: 25.72418333332867 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 40.68226159689416,
            "unit": "iter/sec",
            "range": "stddev: 0.0015111795612237015",
            "extra": "mean: 24.580737666667574 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 38.11469764487432,
            "unit": "iter/sec",
            "range": "stddev: 0.0004344248364951513",
            "extra": "mean: 26.236597999997002 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9366082707779682,
            "unit": "iter/sec",
            "range": "stddev: 0.3517100771689995",
            "extra": "mean: 1.0676822223333318 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8366959618782036,
            "unit": "iter/sec",
            "range": "stddev: 0.008328308460931478",
            "extra": "mean: 1.1951772753333405 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9296878916237589,
            "unit": "iter/sec",
            "range": "stddev: 0.031221208277865835",
            "extra": "mean: 1.0756297990000026 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1822.000289087241,
            "unit": "iter/sec",
            "range": "stddev: 0.000029239597378205346",
            "extra": "mean: 548.8473333343791 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1977.4217979119444,
            "unit": "iter/sec",
            "range": "stddev: 0.000017206889201990513",
            "extra": "mean: 505.70899999987284 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.3203485596612878,
            "unit": "iter/sec",
            "range": "stddev: 0.0069541784407880875",
            "extra": "mean: 757.3757646666669 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8404787074230889,
            "unit": "iter/sec",
            "range": "stddev: 0.5395402203497105",
            "extra": "mean: 1.189798136666667 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8648bae9e771c353f95d94088b9c9b8f552da39f",
          "message": "add readme badges for PyPI and licence (#580)\n\nCo-authored-by: Caroline Malin-Mayor <malinmayorc@janelia.hhmi.org>",
          "timestamp": "2026-10-29T09:39:05-07:00",
          "tree_id": "ab36737533822d44677f3bf03291aada6efad189",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/8648bae9e771c353f95d94088b9c9b8f552da39f"
        },
        "date": 1793292183530,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.788332043137985,
            "unit": "iter/sec",
            "range": "stddev: 0.14431616785660464",
            "extra": "mean: 358.6373446666708 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5117925147397826,
            "unit": "iter/sec",
            "range": "stddev: 1.3543824189228464",
            "extra": "mean: 1.9539168143333303 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.920868442014522,
            "unit": "iter/sec",
            "range": "stddev: 0.0012809561001793672",
            "extra": "mean: 144.49053733333508 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.745488054340301,
            "unit": "iter/sec",
            "range": "stddev: 0.007394321782583498",
            "extra": "mean: 148.24724200001546 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.534484956250205,
            "unit": "iter/sec",
            "range": "stddev: 0.0009622893488559557",
            "extra": "mean: 117.17168700000495 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 42.937959457649015,
            "unit": "iter/sec",
            "range": "stddev: 0.0012722643096699838",
            "extra": "mean: 23.289415999992496 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 43.4964127421021,
            "unit": "iter/sec",
            "range": "stddev: 0.0013882251441006542",
            "extra": "mean: 22.990401666665623 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 34.121079492227196,
            "unit": "iter/sec",
            "range": "stddev: 0.0010240300777399666",
            "extra": "mean: 29.30739633333701 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.990877961631178,
            "unit": "iter/sec",
            "range": "stddev: 0.3203882527381251",
            "extra": "mean: 1.0092060159999978 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8639013330132324,
            "unit": "iter/sec",
            "range": "stddev: 0.02312157681809632",
            "extra": "mean: 1.157539596000002 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.972870459141075,
            "unit": "iter/sec",
            "range": "stddev: 0.031853837629956035",
            "extra": "mean: 1.027886077333335 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1907.0103608197262,
            "unit": "iter/sec",
            "range": "stddev: 0.000021452900216753433",
            "extra": "mean: 524.3809999910809 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2077.37818245755,
            "unit": "iter/sec",
            "range": "stddev: 0.000005175008778745135",
            "extra": "mean: 481.37600001988784 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.371742413551129,
            "unit": "iter/sec",
            "range": "stddev: 0.006980797397670385",
            "extra": "mean: 728.9998400000096 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.893879813725732,
            "unit": "iter/sec",
            "range": "stddev: 0.511723948463142",
            "extra": "mean: 1.1187186293333486 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "malinmayorc@janelia.hhmi.org",
            "name": "Caroline Malin-Mayor",
            "username": "cmalinmayor"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e747577f3cc3456d356ecefea2838765811f2c45",
          "message": "Merge pull request #556 from live-image-tracking-tools/separate-app-from-tracks-singleton\n\nAdd concept of NTEApp Singleton",
          "timestamp": "2026-11-16T16:57:24+01:00",
          "tree_id": "b72e53dda7da2f51613d3cb096ccc73674f696a3",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/e747577f3cc3456d356ecefea2838765811f2c45"
        },
        "date": 1794844896666,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.5142950475404686,
            "unit": "iter/sec",
            "range": "stddev: 0.15467705176939223",
            "extra": "mean: 397.72579633333766 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4909408097289674,
            "unit": "iter/sec",
            "range": "stddev: 1.4276791367068633",
            "extra": "mean: 2.0369054276666625 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.966098044207674,
            "unit": "iter/sec",
            "range": "stddev: 0.0004242655289291677",
            "extra": "mean: 143.55238666666517 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.5423231849818375,
            "unit": "iter/sec",
            "range": "stddev: 0.013340299647763726",
            "extra": "mean: 152.85090200000204 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.298447444020596,
            "unit": "iter/sec",
            "range": "stddev: 0.009004062070112872",
            "extra": "mean: 120.50446866667149 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 36.83462169585275,
            "unit": "iter/sec",
            "range": "stddev: 0.0017739100215538588",
            "extra": "mean: 27.148371666664655 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 34.870674027000994,
            "unit": "iter/sec",
            "range": "stddev: 0.004420112580396386",
            "extra": "mean: 28.677392333330925 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 37.73928356877036,
            "unit": "iter/sec",
            "range": "stddev: 0.0005421761594115923",
            "extra": "mean: 26.497588333327826 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9161496424766133,
            "unit": "iter/sec",
            "range": "stddev: 0.35162510660786195",
            "extra": "mean: 1.0915247396666719 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8032108793992635,
            "unit": "iter/sec",
            "range": "stddev: 0.028011032841422506",
            "extra": "mean: 1.2450030566666612 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8973688672795347,
            "unit": "iter/sec",
            "range": "stddev: 0.03925435770376826",
            "extra": "mean: 1.1143689473333325 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1613.7508788390223,
            "unit": "iter/sec",
            "range": "stddev: 0.000026118634924791694",
            "extra": "mean: 619.6743333267326 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1809.7680420569318,
            "unit": "iter/sec",
            "range": "stddev: 0.000028124059071187626",
            "extra": "mean: 552.5569999917934 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.258355600204838,
            "unit": "iter/sec",
            "range": "stddev: 0.006164254589461236",
            "extra": "mean: 794.6879243333266 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8013296079683708,
            "unit": "iter/sec",
            "range": "stddev: 0.5875510150552413",
            "extra": "mean: 1.2479259346666634 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "292860ee886e66a750b6af20955ee58cf95cfb99",
          "message": "Fix tree widget canvas cleanup for rendercanvas 3.0 (#582)\n\n* fix tree widget canvas cleanup for rendercanvas 3\n\n* higher pin for funtracks (2.2.1)",
          "timestamp": "2026-11-17T15:41:23-08:00",
          "tree_id": "e8478c643c930dfea81fc7ccbd14ca8c1407533a",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/292860ee886e66a750b6af20955ee58cf95cfb99"
        },
        "date": 1794959139101,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.6477266214567807,
            "unit": "iter/sec",
            "range": "stddev: 0.14509251256976957",
            "extra": "mean: 377.6824963333259 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4847904574482394,
            "unit": "iter/sec",
            "range": "stddev: 1.4373988417484789",
            "extra": "mean: 2.06274687266667 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.509949611688032,
            "unit": "iter/sec",
            "range": "stddev: 0.005730560543890843",
            "extra": "mean: 153.6110199999996 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.372101911498301,
            "unit": "iter/sec",
            "range": "stddev: 0.011973751294697478",
            "extra": "mean: 156.9340876666653 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 7.824466972076157,
            "unit": "iter/sec",
            "range": "stddev: 0.006674475176459651",
            "extra": "mean: 127.80423299999674 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.28608275374325,
            "unit": "iter/sec",
            "range": "stddev: 0.00022538065350274865",
            "extra": "mean: 24.822467999996434 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 40.69845936254142,
            "unit": "iter/sec",
            "range": "stddev: 0.0006989924021615804",
            "extra": "mean: 24.57095466666222 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.28567223745997,
            "unit": "iter/sec",
            "range": "stddev: 0.0007174465672417086",
            "extra": "mean: 30.97349166667603 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9196259367673362,
            "unit": "iter/sec",
            "range": "stddev: 0.3500897354215943",
            "extra": "mean: 1.0873986476666744 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7873458716326278,
            "unit": "iter/sec",
            "range": "stddev: 0.03986311473683957",
            "extra": "mean: 1.2700898499999955 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8854565476295726,
            "unit": "iter/sec",
            "range": "stddev: 0.03436863609416637",
            "extra": "mean: 1.129360895999999 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1774.0666931216242,
            "unit": "iter/sec",
            "range": "stddev: 0.00000979069284587167",
            "extra": "mean: 563.6766666536156 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1903.2815747072914,
            "unit": "iter/sec",
            "range": "stddev: 0.000011313523516178421",
            "extra": "mean: 525.4083333170456 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2687449013212841,
            "unit": "iter/sec",
            "range": "stddev: 0.017005127420622008",
            "extra": "mean: 788.1805073333416 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8131382504914682,
            "unit": "iter/sec",
            "range": "stddev: 0.5329592864129015",
            "extra": "mean: 1.2298031723333527 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d19335ecdac63a47d6ade5f13a3a85afcd2315df",
          "message": "Remember last load location (#578)\n\n* remember last loaded location on Ubuntu + when loading external csf/geff\n\n* record when pick, even if unsuccessful\n\n* solve QT peculiarity\n\n* dialog option for ubuntu",
          "timestamp": "2026-11-17T16:09:55-08:00",
          "tree_id": "1541feb8cbc66e1c2c45389967fafbf4e840fc64",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/d19335ecdac63a47d6ade5f13a3a85afcd2315df"
        },
        "date": 1794960833271,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.8378656600426786,
            "unit": "iter/sec",
            "range": "stddev: 0.1461179200494275",
            "extra": "mean: 352.3774976666658 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5160957700299701,
            "unit": "iter/sec",
            "range": "stddev: 1.351201797557502",
            "extra": "mean: 1.9376248713333364 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.715761885758494,
            "unit": "iter/sec",
            "range": "stddev: 0.005740745746600703",
            "extra": "mean: 148.90343300000097 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.528515331961534,
            "unit": "iter/sec",
            "range": "stddev: 0.010408326184621218",
            "extra": "mean: 153.17418266666513 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.255831122417108,
            "unit": "iter/sec",
            "range": "stddev: 0.00119859886436261",
            "extra": "mean: 121.12650866666759 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 45.48063480051081,
            "unit": "iter/sec",
            "range": "stddev: 0.0001940621182831642",
            "extra": "mean: 21.98737999999878 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 46.440052625867935,
            "unit": "iter/sec",
            "range": "stddev: 0.0005643821808167861",
            "extra": "mean: 21.533136666666525 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 31.778868901708293,
            "unit": "iter/sec",
            "range": "stddev: 0.0008195807202680968",
            "extra": "mean: 31.46745100000222 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9908914018821142,
            "unit": "iter/sec",
            "range": "stddev: 0.30131495725582225",
            "extra": "mean: 1.0091923273333332 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8701048362343958,
            "unit": "iter/sec",
            "range": "stddev: 0.009398267467420139",
            "extra": "mean: 1.1492867966666627 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9703223286768694,
            "unit": "iter/sec",
            "range": "stddev: 0.034954665917582055",
            "extra": "mean: 1.0305853739999975 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1810.2168639783713,
            "unit": "iter/sec",
            "range": "stddev: 0.00001538335960784748",
            "extra": "mean: 552.42000000059 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2118.6126477192975,
            "unit": "iter/sec",
            "range": "stddev: 0.000004051853027547076",
            "extra": "mean: 472.0069999943159 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.3828768057269363,
            "unit": "iter/sec",
            "range": "stddev: 0.003857345429508174",
            "extra": "mean: 723.130213666669 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.2285359711161414,
            "unit": "iter/sec",
            "range": "stddev: 0.007154914875816124",
            "extra": "mean: 813.9769803333365 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2a2737ad0fd5274f822ea105aadeb271327a1682",
          "message": "Speedup CI tests (20 min > 4 min) (#583)\n\n* fix tree widget canvas cleanup for rendercanvas 3\n\n* higher pin for funtracks (2.2.1)\n\n* clean run with timeout and durations\n\n* run CI tests in parallel with pytest-xdist\n\n* free shared test viewer fully before the next module\n\n* flush deferred deletes after closing shared test viewer\n\n* update comment\n\n* collect coverage on one CI job only\n\n* use one test worker per logical CPU in CI\n\n* use ViewerModel instead of full Qt viewer in most tests",
          "timestamp": "2026-11-18T08:47:01-08:00",
          "tree_id": "95bb675333bc9db59b801ac35887da255340ece9",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/2a2737ad0fd5274f822ea105aadeb271327a1682"
        },
        "date": 1795020681960,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.252321449864233,
            "unit": "iter/sec",
            "range": "stddev: 0.014983597975878562",
            "extra": "mean: 307.47268233333597 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.47897335647591754,
            "unit": "iter/sec",
            "range": "stddev: 1.4611659075722705",
            "extra": "mean: 2.0877988023333387 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.470592682240045,
            "unit": "iter/sec",
            "range": "stddev: 0.0035394907296602755",
            "extra": "mean: 154.54534833334796 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.216994017615828,
            "unit": "iter/sec",
            "range": "stddev: 0.007258316488308593",
            "extra": "mean: 160.84943900002222 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 7.8344732901110286,
            "unit": "iter/sec",
            "range": "stddev: 0.0022385821007309065",
            "extra": "mean: 127.64099933332318 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 39.01163096667365,
            "unit": "iter/sec",
            "range": "stddev: 0.0013748362229112306",
            "extra": "mean: 25.63338099999631 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 41.34333537030456,
            "unit": "iter/sec",
            "range": "stddev: 0.0008618237343906972",
            "extra": "mean: 24.18769533331518 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 31.909140127496293,
            "unit": "iter/sec",
            "range": "stddev: 0.0007135693372820603",
            "extra": "mean: 31.33898299999297 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.930728584527441,
            "unit": "iter/sec",
            "range": "stddev: 0.33278914838797363",
            "extra": "mean: 1.074427085000006 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7952688307828204,
            "unit": "iter/sec",
            "range": "stddev: 0.0015763877761738553",
            "extra": "mean: 1.2574364306666628 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8791489013641519,
            "unit": "iter/sec",
            "range": "stddev: 0.04174780493711108",
            "extra": "mean: 1.1374637429999932 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1682.5782483068417,
            "unit": "iter/sec",
            "range": "stddev: 0.000026680436011632745",
            "extra": "mean: 594.325999998091 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1930.5988331821534,
            "unit": "iter/sec",
            "range": "stddev: 0.000008805555261850052",
            "extra": "mean: 517.9739999903177 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2661094929007957,
            "unit": "iter/sec",
            "range": "stddev: 0.01531457152680697",
            "extra": "mean: 789.8211059999957 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.0929746213748426,
            "unit": "iter/sec",
            "range": "stddev: 0.022468667705009254",
            "extra": "mean: 914.9343273333367 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c27add523d5e0804b8d8e1df435c6d3e22dc14f1",
          "message": "Merge pull request #557 from live-image-tracking-tools/open-file-from-cli\n\nopen nTE and geff directly from cli",
          "timestamp": "2026-11-18T09:43:46-08:00",
          "tree_id": "250e34d69290f399effe533528cabac490047383",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/c27add523d5e0804b8d8e1df435c6d3e22dc14f1"
        },
        "date": 1795024029921,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 4.229433253659849,
            "unit": "iter/sec",
            "range": "stddev: 0.01644055632454395",
            "extra": "mean: 236.4382980000149 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6307589055500062,
            "unit": "iter/sec",
            "range": "stddev: 1.0860610440871126",
            "extra": "mean: 1.5853918053333302 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.977686588422982,
            "unit": "iter/sec",
            "range": "stddev: 0.001661498174900742",
            "extra": "mean: 111.38726999999449 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.708313910890794,
            "unit": "iter/sec",
            "range": "stddev: 0.007309951220981224",
            "extra": "mean: 114.83279199999667 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.803548645944979,
            "unit": "iter/sec",
            "range": "stddev: 0.00482617563723429",
            "extra": "mean: 92.56217866666816 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 54.1319201389849,
            "unit": "iter/sec",
            "range": "stddev: 0.0008846415522876473",
            "extra": "mean: 18.473388666658746 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 56.82935179948179,
            "unit": "iter/sec",
            "range": "stddev: 0.0009386434113516487",
            "extra": "mean: 17.59654066666864 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 40.190377531400514,
            "unit": "iter/sec",
            "range": "stddev: 0.0005982284680784364",
            "extra": "mean: 24.88157766666177 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.1617667115415984,
            "unit": "iter/sec",
            "range": "stddev: 0.3486853830205175",
            "extra": "mean: 860.7580076666655 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.0958489172151007,
            "unit": "iter/sec",
            "range": "stddev: 0.013025518588136635",
            "extra": "mean: 912.5345513333324 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.1945721660652426,
            "unit": "iter/sec",
            "range": "stddev: 0.03850346503017197",
            "extra": "mean: 837.1197893333336 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1982.4775418485387,
            "unit": "iter/sec",
            "range": "stddev: 0.000025957085532593766",
            "extra": "mean: 504.4193333295274 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2187.708288090357,
            "unit": "iter/sec",
            "range": "stddev: 0.000010152187361097681",
            "extra": "mean: 457.099333326975 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.6940095429430442,
            "unit": "iter/sec",
            "range": "stddev: 0.005309834374587277",
            "extra": "mean: 590.3154466666555 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.006489519999851,
            "unit": "iter/sec",
            "range": "stddev: 0.5440560398688293",
            "extra": "mean: 993.5523223333197 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "teun.huijben@czbiohub.org",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "teun.huijben@czbiohub.org",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "distinct": true,
          "id": "8344d4f9d20534bd78826a1cd7d67ab6bbc7394d",
          "message": "color nodes by continuous features",
          "timestamp": "2026-11-19T12:41:19-08:00",
          "tree_id": "4eec57f8d8fdfbaf99ba77c574365884e8d70123",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/8344d4f9d20534bd78826a1cd7d67ab6bbc7394d"
        },
        "date": 1795121121727,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.921946925884653,
            "unit": "iter/sec",
            "range": "stddev: 0.15068157349886188",
            "extra": "mean: 342.2375646666609 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5977090312516854,
            "unit": "iter/sec",
            "range": "stddev: 1.184737683740129",
            "extra": "mean: 1.673054860666672 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.881621327894464,
            "unit": "iter/sec",
            "range": "stddev: 0.0011383664058405537",
            "extra": "mean: 112.59205533333254 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.6649561523326,
            "unit": "iter/sec",
            "range": "stddev: 0.005791581457780476",
            "extra": "mean: 115.40739299999814 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.052654847693828,
            "unit": "iter/sec",
            "range": "stddev: 0.0018267676952834926",
            "extra": "mean: 90.47600000000482 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 46.41606837644559,
            "unit": "iter/sec",
            "range": "stddev: 0.0008215080427438269",
            "extra": "mean: 21.54426333333011 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 51.82519348419001,
            "unit": "iter/sec",
            "range": "stddev: 0.0011371513104050687",
            "extra": "mean: 19.295634666661954 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 40.44445544534056,
            "unit": "iter/sec",
            "range": "stddev: 0.0011435064822320903",
            "extra": "mean: 24.725267999997413 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.0978684964749104,
            "unit": "iter/sec",
            "range": "stddev: 0.3862838779922329",
            "extra": "mean: 910.8559023333385 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.053485249834689,
            "unit": "iter/sec",
            "range": "stddev: 0.045179025378753006",
            "extra": "mean: 949.2301863333333 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.1494034663058474,
            "unit": "iter/sec",
            "range": "stddev: 0.05630617899954084",
            "extra": "mean: 870.0165166666617 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1838.7208876727132,
            "unit": "iter/sec",
            "range": "stddev: 0.000006940793206754753",
            "extra": "mean: 543.8563333370894 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2145.7001956224417,
            "unit": "iter/sec",
            "range": "stddev: 0.000008769027856638817",
            "extra": "mean: 466.04833333200685 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.596709518056752,
            "unit": "iter/sec",
            "range": "stddev: 0.015030003194624669",
            "extra": "mean: 626.2879933333352 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.402283282619112,
            "unit": "iter/sec",
            "range": "stddev: 0.016079633259187893",
            "extra": "mean: 713.1226710000078 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c27add523d5e0804b8d8e1df435c6d3e22dc14f1",
          "message": "Merge pull request #557 from live-image-tracking-tools/open-file-from-cli\n\nopen nTE and geff directly from cli",
          "timestamp": "2026-11-18T09:43:46-08:00",
          "tree_id": "250e34d69290f399effe533528cabac490047383",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/c27add523d5e0804b8d8e1df435c6d3e22dc14f1"
        },
        "date": 1795121261078,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.2274784971693604,
            "unit": "iter/sec",
            "range": "stddev: 0.017517710353558303",
            "extra": "mean: 309.8393996666573 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.4893904791694343,
            "unit": "iter/sec",
            "range": "stddev: 1.431953659949304",
            "extra": "mean: 2.0433581006666564 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.341034145181734,
            "unit": "iter/sec",
            "range": "stddev: 0.011566567626937635",
            "extra": "mean: 157.70298299999772 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.522944754969332,
            "unit": "iter/sec",
            "range": "stddev: 0.005898069126606262",
            "extra": "mean: 153.3049930000061 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 7.9829733396874545,
            "unit": "iter/sec",
            "range": "stddev: 0.005550248991090786",
            "extra": "mean: 125.26660899999342 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 39.89457990243961,
            "unit": "iter/sec",
            "range": "stddev: 0.000677870156578325",
            "extra": "mean: 25.06606166665885 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 41.701032951293655,
            "unit": "iter/sec",
            "range": "stddev: 0.0004195978354007741",
            "extra": "mean: 23.980221333317786 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.99003826206321,
            "unit": "iter/sec",
            "range": "stddev: 0.0006418164782597015",
            "extra": "mean: 30.31218066666952 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9339852611061245,
            "unit": "iter/sec",
            "range": "stddev: 0.32911811827646237",
            "extra": "mean: 1.070680707333319 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.7834422098336439,
            "unit": "iter/sec",
            "range": "stddev: 0.01462975826959486",
            "extra": "mean: 1.2764183336666786 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.8849384042871401,
            "unit": "iter/sec",
            "range": "stddev: 0.0476470997900924",
            "extra": "mean: 1.1300221519999998 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1909.6299456119089,
            "unit": "iter/sec",
            "range": "stddev: 0.000005207500960357591",
            "extra": "mean: 523.6616666479676 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2010.5136459720304,
            "unit": "iter/sec",
            "range": "stddev: 0.00001118292268094488",
            "extra": "mean: 497.38533334675594 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2930208203440587,
            "unit": "iter/sec",
            "range": "stddev: 0.014899596622449164",
            "extra": "mean: 773.382751666683 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.8363329448199474,
            "unit": "iter/sec",
            "range": "stddev: 0.5252747862867841",
            "extra": "mean: 1.1956960516667057 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "986e8637f1d61de94cda983a42ae2b585a1032eb",
          "message": "Remove motile code from NTE (#552)\n\n* Remove motile code from NTE\n\n* Ask tracks for all available features\n\n* Update feature list on initialization\n\n* Remove all internal node attributes from _discover_features\n\n* remove motile where possible\n\n* remove motile/solve mentions\n\n---------\n\nCo-authored-by: Jan Funke <funkej@janelia.hhmi.org>\nCo-authored-by: Teun Huijben <45037215+TeunHuijben@users.noreply.github.com>\nCo-authored-by: Teun Huijben <teun.huijben@czbiohub.org>",
          "timestamp": "2026-11-20T14:22:57-08:00",
          "tree_id": "dcc83178adf0e237ea1231c5202d5d8020d0f6ba",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/986e8637f1d61de94cda983a42ae2b585a1032eb"
        },
        "date": 1795213602950,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.903454791628492,
            "unit": "iter/sec",
            "range": "stddev: 0.1386199677433423",
            "extra": "mean: 344.417279333328 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5330759697517445,
            "unit": "iter/sec",
            "range": "stddev: 1.3279174978769952",
            "extra": "mean: 1.8759052306666604 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 7.141460630230644,
            "unit": "iter/sec",
            "range": "stddev: 0.0047208766016349",
            "extra": "mean: 140.02737700000503 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.868095247724928,
            "unit": "iter/sec",
            "range": "stddev: 0.006846212920184546",
            "extra": "mean: 145.60077633332943 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.3599415876387,
            "unit": "iter/sec",
            "range": "stddev: 0.005542940128903488",
            "extra": "mean: 119.61806066667198 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 45.911188570444466,
            "unit": "iter/sec",
            "range": "stddev: 0.00027148673844798926",
            "extra": "mean: 21.781182999992172 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 49.539010608488134,
            "unit": "iter/sec",
            "range": "stddev: 0.0004940017432909503",
            "extra": "mean: 20.186111666684308 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.10476296875148,
            "unit": "iter/sec",
            "range": "stddev: 0.0012581830708937199",
            "extra": "mean: 30.2071336666548 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.0491753303543594,
            "unit": "iter/sec",
            "range": "stddev: 0.29634371757467753",
            "extra": "mean: 953.1295400000014 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.908078577589093,
            "unit": "iter/sec",
            "range": "stddev: 0.00897985394651725",
            "extra": "mean: 1.1012262866666827 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.0013487994761854,
            "unit": "iter/sec",
            "range": "stddev: 0.03273050873476606",
            "extra": "mean: 998.6530173333298 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1876.5352404291407,
            "unit": "iter/sec",
            "range": "stddev: 0.00006634171539741571",
            "extra": "mean: 532.8969999898922 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2180.126403781247,
            "unit": "iter/sec",
            "range": "stddev: 0.000016201871021874045",
            "extra": "mean: 458.6889999889839 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.4436896392278542,
            "unit": "iter/sec",
            "range": "stddev: 0.012577472331406324",
            "extra": "mean: 692.6696520000254 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.914784008879444,
            "unit": "iter/sec",
            "range": "stddev: 0.4624086407565771",
            "extra": "mean: 1.0931542203333227 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88d88d9ff24a709fe7b5afb69629a1d8c8f071f5",
          "message": "Merge pull request #590 from live-image-tracking-tools/remove-macos-bench\n\nRemove macos benchmark",
          "timestamp": "2026-11-20T14:52:47-08:00",
          "tree_id": "3588aac68fae0cd66e1e4841d2ad9cfb329f6ecd",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/88d88d9ff24a709fe7b5afb69629a1d8c8f071f5"
        },
        "date": 1795215368601,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.964988920506019,
            "unit": "iter/sec",
            "range": "stddev: 0.1129563923767742",
            "extra": "mean: 252.20751433332583 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.7373826866944392,
            "unit": "iter/sec",
            "range": "stddev: 0.9941750784759026",
            "extra": "mean: 1.3561479243333328 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 10.8831929070713,
            "unit": "iter/sec",
            "range": "stddev: 0.0006153265724030414",
            "extra": "mean: 91.88479966667273 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 10.235742245667781,
            "unit": "iter/sec",
            "range": "stddev: 0.00729848883331473",
            "extra": "mean: 97.69687200000021 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 13.177020720064608,
            "unit": "iter/sec",
            "range": "stddev: 0.0031337298418849255",
            "extra": "mean: 75.88968866667282 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 63.403142094874916,
            "unit": "iter/sec",
            "range": "stddev: 0.00041888320814144776",
            "extra": "mean: 15.772088999999784 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 65.51929281097426,
            "unit": "iter/sec",
            "range": "stddev: 0.0007521524529691112",
            "extra": "mean: 15.262679999996939 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 57.498316113925554,
            "unit": "iter/sec",
            "range": "stddev: 0.00011633514930176253",
            "extra": "mean: 17.391813666658134 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.4084074052854019,
            "unit": "iter/sec",
            "range": "stddev: 0.2845129218808823",
            "extra": "mean: 710.0218276666604 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.3282286131079457,
            "unit": "iter/sec",
            "range": "stddev: 0.0055593548945830785",
            "extra": "mean: 752.8824406666578 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.4879450560218246,
            "unit": "iter/sec",
            "range": "stddev: 0.016614251773054957",
            "extra": "mean: 672.0678266666672 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1838.083246732819,
            "unit": "iter/sec",
            "range": "stddev: 0.000016684493756377908",
            "extra": "mean: 544.045000016998 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1962.0461787472202,
            "unit": "iter/sec",
            "range": "stddev: 0.000005521449359767889",
            "extra": "mean: 509.6719999926336 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 2.0713173924319137,
            "unit": "iter/sec",
            "range": "stddev: 0.004829108752995254",
            "extra": "mean: 482.78453299999074 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.2226785289285438,
            "unit": "iter/sec",
            "range": "stddev: 0.48241676998425864",
            "extra": "mean: 817.8764706666755 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07b49d597358f2a17064a5d9f49b4d86aeca275f",
          "message": "find geff in selected plain folder (#558)\n\n* find geff in selected plain folder\n\n* dont create empty tracks group when motileRun load fails\n\n* double ** in codeowners makes anniek code owners of all subfolders as well\n\n* explain resolve param",
          "timestamp": "2026-12-02T14:02:58-08:00",
          "tree_id": "9dfeb63e566bfe4952d1aaa8f538396a65b4d3a9",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/07b49d597358f2a17064a5d9f49b4d86aeca275f"
        },
        "date": 1796249232265,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 2.7576525621547354,
            "unit": "iter/sec",
            "range": "stddev: 0.13747452370910415",
            "extra": "mean: 362.627262666706 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.46741097411426386,
            "unit": "iter/sec",
            "range": "stddev: 1.6213168225429844",
            "extra": "mean: 2.139444846999974 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.7227899513767015,
            "unit": "iter/sec",
            "range": "stddev: 0.0014377721180516042",
            "extra": "mean: 148.7477679999832 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.32947324851623,
            "unit": "iter/sec",
            "range": "stddev: 0.010284778964434551",
            "extra": "mean: 157.9910303332781 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.137915930510287,
            "unit": "iter/sec",
            "range": "stddev: 0.0014459762403936796",
            "extra": "mean: 122.88158400000763 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 40.678741617775586,
            "unit": "iter/sec",
            "range": "stddev: 0.0019386035468836826",
            "extra": "mean: 24.582864666664744 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 41.09132308218742,
            "unit": "iter/sec",
            "range": "stddev: 0.0014083811426114973",
            "extra": "mean: 24.336038000039178 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 32.655734818310535,
            "unit": "iter/sec",
            "range": "stddev: 0.0005980687618911197",
            "extra": "mean: 30.622492666717942 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 0.9689566733310477,
            "unit": "iter/sec",
            "range": "stddev: 0.3161706712049542",
            "extra": "mean: 1.03203788933331 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8187419541631447,
            "unit": "iter/sec",
            "range": "stddev: 0.013543413588269921",
            "extra": "mean: 1.2213860483332912 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9083869249144324,
            "unit": "iter/sec",
            "range": "stddev: 0.037015153138100505",
            "extra": "mean: 1.1008524809999851 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1713.8841758190658,
            "unit": "iter/sec",
            "range": "stddev: 0.0000172162853489484",
            "extra": "mean: 583.4699999619867 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1881.291745049233,
            "unit": "iter/sec",
            "range": "stddev: 0.000009028072653920624",
            "extra": "mean: 531.5496666753461 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.2658953547985026,
            "unit": "iter/sec",
            "range": "stddev: 0.019699503162646084",
            "extra": "mean: 789.9547116666478 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.852001171021074,
            "unit": "iter/sec",
            "range": "stddev: 0.5048906036257861",
            "extra": "mean: 1.1737073070000104 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30d1f6ef0decbe2a7625ddb6beff83624501fed5",
          "message": "Merge pull request #555 from live-image-tracking-tools/bugfix-intensity-from-multiscale\n\nuse layer.data[0] to get intensity for multiscale layers",
          "timestamp": "2026-12-11T08:37:35-08:00",
          "tree_id": "26264307343b60355a5f037b3e0af0e541bc6957",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/30d1f6ef0decbe2a7625ddb6beff83624501fed5"
        },
        "date": 1797007270319,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.015915238048058,
            "unit": "iter/sec",
            "range": "stddev: 0.15194110080483877",
            "extra": "mean: 331.57430533333354 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5760704118421264,
            "unit": "iter/sec",
            "range": "stddev: 1.3258555526200233",
            "extra": "mean: 1.735898910000003 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.944576470368375,
            "unit": "iter/sec",
            "range": "stddev: 0.0013731474561546706",
            "extra": "mean: 111.79959200000174 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.743933870374061,
            "unit": "iter/sec",
            "range": "stddev: 0.006076628781877414",
            "extra": "mean: 114.3650003333363 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 10.89875963795966,
            "unit": "iter/sec",
            "range": "stddev: 0.001347990346360325",
            "extra": "mean: 91.7535603333306 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 51.525890291383135,
            "unit": "iter/sec",
            "range": "stddev: 0.0006813008729802787",
            "extra": "mean: 19.407719000000156 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 51.432382421161044,
            "unit": "iter/sec",
            "range": "stddev: 0.0035078541107009657",
            "extra": "mean: 19.44300366666596 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 41.709045373941926,
            "unit": "iter/sec",
            "range": "stddev: 0.0006279880618675481",
            "extra": "mean: 23.97561466666313 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.1566458814870009,
            "unit": "iter/sec",
            "range": "stddev: 0.34806171143587283",
            "extra": "mean: 864.5688503333323 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.0678628347872596,
            "unit": "iter/sec",
            "range": "stddev: 0.025608232117553364",
            "extra": "mean: 936.4498579999937 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.1692429637513295,
            "unit": "iter/sec",
            "range": "stddev: 0.036951279143488974",
            "extra": "mean: 855.2542379999958 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1907.165538766521,
            "unit": "iter/sec",
            "range": "stddev: 0.00002717800966765486",
            "extra": "mean: 524.3383333398318 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1868.5150848118844,
            "unit": "iter/sec",
            "range": "stddev: 0.00006279734738497787",
            "extra": "mean: 535.1843333395815 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.6621306069719364,
            "unit": "iter/sec",
            "range": "stddev: 0.008244366650090486",
            "extra": "mean: 601.6374380000116 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.4536278358520334,
            "unit": "iter/sec",
            "range": "stddev: 0.007263864902463053",
            "extra": "mean: 687.933991999993 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01867dc52b9d970a229e8021bcefb46a91722034",
          "message": "fix crash when opening a geff from cli (#595)",
          "timestamp": "2026-12-11T12:53:28-08:00",
          "tree_id": "6149eaa9f4856f7b2854a923cc0412f2a8dbc0b3",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/01867dc52b9d970a229e8021bcefb46a91722034"
        },
        "date": 1797022622495,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.1273559805973434,
            "unit": "iter/sec",
            "range": "stddev: 0.15472656394891443",
            "extra": "mean: 319.7589293333323 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5803064654966146,
            "unit": "iter/sec",
            "range": "stddev: 1.2537186605347082",
            "extra": "mean: 1.7232273969999976 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 8.986262511786594,
            "unit": "iter/sec",
            "range": "stddev: 0.0012787331204114649",
            "extra": "mean: 111.28096900000155 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.758719856687202,
            "unit": "iter/sec",
            "range": "stddev: 0.006841978528715461",
            "extra": "mean: 114.17193566666128 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.032486218466842,
            "unit": "iter/sec",
            "range": "stddev: 0.00039130457651390837",
            "extra": "mean: 90.64140033333008 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 54.375892716203865,
            "unit": "iter/sec",
            "range": "stddev: 0.0009275697713008967",
            "extra": "mean: 18.390502666671676 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 58.881113986720514,
            "unit": "iter/sec",
            "range": "stddev: 0.0007043893080577505",
            "extra": "mean: 16.983374333330897 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 41.090394992797236,
            "unit": "iter/sec",
            "range": "stddev: 0.0006246932531311926",
            "extra": "mean: 24.336587666662506 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.1199471628042332,
            "unit": "iter/sec",
            "range": "stddev: 0.3635222609053789",
            "extra": "mean: 892.8992663333352 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.058263953795448,
            "unit": "iter/sec",
            "range": "stddev: 0.04246614946143376",
            "extra": "mean: 944.9438360000025 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.1426196163971394,
            "unit": "iter/sec",
            "range": "stddev: 0.02351108005249413",
            "extra": "mean: 875.1818939999984 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1960.2039395985555,
            "unit": "iter/sec",
            "range": "stddev: 0.00002759429848402068",
            "extra": "mean: 510.1510000050288 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2102.3847350690226,
            "unit": "iter/sec",
            "range": "stddev: 0.00001126668883204045",
            "extra": "mean: 475.6503333188296 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.6365554091167072,
            "unit": "iter/sec",
            "range": "stddev: 0.006687058433810145",
            "extra": "mean: 611.0395006666636 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 0.9489717640882086,
            "unit": "iter/sec",
            "range": "stddev: 0.5925596654817504",
            "extra": "mean: 1.0537721329999954 sec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e51d8a436a4872039c2d053ff0ec94ae446a699",
          "message": "Merge pull request #514 from live-image-tracking-tools/speedup-extract-tracks\n\nSpeedup extract tracks",
          "timestamp": "2026-12-11T22:04:47-08:00",
          "tree_id": "f353391491322a3c59159aaeb5795c58ea93963f",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/2e51d8a436a4872039c2d053ff0ec94ae446a699"
        },
        "date": 1797055685665,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 4.118622664431571,
            "unit": "iter/sec",
            "range": "stddev: 0.15353749930008512",
            "extra": "mean: 242.79961566666466 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6757196724836202,
            "unit": "iter/sec",
            "range": "stddev: 1.3144495597606374",
            "extra": "mean: 1.4799036356666686 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 9.09816498776652,
            "unit": "iter/sec",
            "range": "stddev: 0.0014401829782720768",
            "extra": "mean: 109.91227366668 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 8.881403300089408,
            "unit": "iter/sec",
            "range": "stddev: 0.005811988854413396",
            "extra": "mean: 112.59481933332911 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 11.218351068424445,
            "unit": "iter/sec",
            "range": "stddev: 0.0011593945130617146",
            "extra": "mean: 89.13966000000073 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 57.59016599545861,
            "unit": "iter/sec",
            "range": "stddev: 0.0005876947531311693",
            "extra": "mean: 17.36407566664866 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 59.476214391166366,
            "unit": "iter/sec",
            "range": "stddev: 0.0002264124772186525",
            "extra": "mean: 16.813444000035815 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 41.161528953191166,
            "unit": "iter/sec",
            "range": "stddev: 0.0008785954184376229",
            "extra": "mean: 24.29453000002013 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.7192080702754104,
            "unit": "iter/sec",
            "range": "stddev: 0.0038090983364318575",
            "extra": "mean: 581.6631606666457 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.1860343525140526,
            "unit": "iter/sec",
            "range": "stddev: 0.012765352571991401",
            "extra": "mean: 843.1458986666674 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.3292180364835222,
            "unit": "iter/sec",
            "range": "stddev: 0.03329590667983434",
            "extra": "mean: 752.3220213333275 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 2002.529862807867,
            "unit": "iter/sec",
            "range": "stddev: 0.000025083376244374293",
            "extra": "mean: 499.3683333130624 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2175.997586034433,
            "unit": "iter/sec",
            "range": "stddev: 0.000009894692766419212",
            "extra": "mean: 459.5593333457752 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.234319974099153,
            "unit": "iter/sec",
            "range": "stddev: 0.5281531499066081",
            "extra": "mean: 810.1626976666504 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.6533759316750622,
            "unit": "iter/sec",
            "range": "stddev: 0.03740318610012842",
            "extra": "mean: 604.823126333334 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4ac638775439e48e34da93b69031d846b0d78d0",
          "message": "Merge pull request #585 from live-image-tracking-tools/feature-coloring\n\nColor nodes/edges by features",
          "timestamp": "2026-12-12T18:41:28-08:00",
          "tree_id": "eba45a292a548c821d510aa7651f9ee9cdcce3e4",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/a4ac638775439e48e34da93b69031d846b0d78d0"
        },
        "date": 1797129885415,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 4.58712245065605,
            "unit": "iter/sec",
            "range": "stddev: 0.12633720450215954",
            "extra": "mean: 218.0015926666575 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.6441172329425972,
            "unit": "iter/sec",
            "range": "stddev: 1.3159654979011304",
            "extra": "mean: 1.5525124136666573 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 10.588181643178705,
            "unit": "iter/sec",
            "range": "stddev: 0.00022088117735718523",
            "extra": "mean: 94.44492299999752 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 10.148933330023413,
            "unit": "iter/sec",
            "range": "stddev: 0.008566222866348028",
            "extra": "mean: 98.5325223333291 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 12.976340873524409,
            "unit": "iter/sec",
            "range": "stddev: 0.0006076771006575176",
            "extra": "mean: 77.06332700000947 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 61.419167247385346,
            "unit": "iter/sec",
            "range": "stddev: 0.0003601433768916355",
            "extra": "mean: 16.281562333337735 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 62.76617565946585,
            "unit": "iter/sec",
            "range": "stddev: 0.000349480175034396",
            "extra": "mean: 15.93214799999032 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 52.85070911382421,
            "unit": "iter/sec",
            "range": "stddev: 0.00009893062990737443",
            "extra": "mean: 18.921221999998277 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.908580256471315,
            "unit": "iter/sec",
            "range": "stddev: 0.013161522164086201",
            "extra": "mean: 523.9496723333256 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 1.3580338407058572,
            "unit": "iter/sec",
            "range": "stddev: 0.00736587595971898",
            "extra": "mean: 736.3586753333303 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 1.4897215255557885,
            "unit": "iter/sec",
            "range": "stddev: 0.016993124546829247",
            "extra": "mean: 671.2663963333133 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1651.3140331109807,
            "unit": "iter/sec",
            "range": "stddev: 0.00003223436453533216",
            "extra": "mean: 605.5783333446622 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 1807.6873712784684,
            "unit": "iter/sec",
            "range": "stddev: 0.000021178494569989583",
            "extra": "mean: 553.1930000112576 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.3817771817591358,
            "unit": "iter/sec",
            "range": "stddev: 0.4778966886856208",
            "extra": "mean: 723.7056836666701 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.9379706473957994,
            "unit": "iter/sec",
            "range": "stddev: 0.00623209599386627",
            "extra": "mean: 516.0036873333335 msec\nrounds: 3"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "45037215+TeunHuijben@users.noreply.github.com",
            "name": "Teun Huijben",
            "username": "TeunHuijben"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71a37dd2022e2f172f71334ffd33c59f84458c1e",
          "message": "Merge pull request #596 from live-image-tracking-tools/delete-find-root-func\n\ndelete unused find_root",
          "timestamp": "2026-12-12T22:10:51-08:00",
          "tree_id": "6f557e355c195b0e547516409abdbfc2a7044dd6",
          "url": "https://github.com/live-image-tracking-tools/napari-track-edit/commit/71a37dd2022e2f172f71334ffd33c59f84458c1e"
        },
        "date": 1797142488259,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/bench_data_model.py::test_extract_sorted_tracks[large]",
            "value": 3.2781283229123823,
            "unit": "iter/sec",
            "range": "stddev: 0.1483696662115314",
            "extra": "mean: 305.0521216666624 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_add_tracks[large]",
            "value": 0.5102367977037319,
            "unit": "iter/sec",
            "range": "stddev: 1.6787420070626455",
            "extra": "mean: 1.9598743260000002 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_treeview[large]",
            "value": 6.708924512393327,
            "unit": "iter/sec",
            "range": "stddev: 0.0053922548067428695",
            "extra": "mean: 149.05518733333642 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_click_node_canvas[large]",
            "value": 6.465425624626129,
            "unit": "iter/sec",
            "range": "stddev: 0.005332057065132927",
            "extra": "mean: 154.66885833333302 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_set_display_mode_lineage[large]",
            "value": 8.158082226746302,
            "unit": "iter/sec",
            "range": "stddev: 0.0011905650974830086",
            "extra": "mean: 122.57782800000427 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_flip_axes[large]",
            "value": 41.061728178096445,
            "unit": "iter/sec",
            "range": "stddev: 0.0007278530850960755",
            "extra": "mean: 24.353577999998304 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_tree_feature_recolor[large]",
            "value": 41.58334461743245,
            "unit": "iter/sec",
            "range": "stddev: 0.0008043520678903194",
            "extra": "mean: 24.048089666668677 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_label_colormap_rebuild[large]",
            "value": 33.06717053392846,
            "unit": "iter/sec",
            "range": "stddev: 0.00042552443661359574",
            "extra": "mean: 30.24147466666231 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_node[large]",
            "value": 1.2403616878474317,
            "unit": "iter/sec",
            "range": "stddev: 0.008493683770397649",
            "extra": "mean: 806.2164526666701 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_delete_nodes_bulk[large]",
            "value": 0.8774874911196631,
            "unit": "iter/sec",
            "range": "stddev: 0.02097875094291803",
            "extra": "mean: 1.1396173849999987 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo_bulk_delete[large]",
            "value": 0.9857587537986326,
            "unit": "iter/sec",
            "range": "stddev: 0.017343789343306257",
            "extra": "mean: 1.0144469893333319 sec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_disconnect_nodes[large]",
            "value": 1877.0894351588718,
            "unit": "iter/sec",
            "range": "stddev: 0.000021424221480420298",
            "extra": "mean: 532.7396666719627 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_connect_nodes[large]",
            "value": 2070.136214991103,
            "unit": "iter/sec",
            "range": "stddev: 0.000013424703009011489",
            "extra": "mean: 483.0599999934293 usec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_undo[large]",
            "value": 1.0264706237612347,
            "unit": "iter/sec",
            "range": "stddev: 0.5121785364319302",
            "extra": "mean: 974.2120006666729 msec\nrounds: 3"
          },
          {
            "name": "tests/benchmarks/bench_ui_actions.py::test_redo[large]",
            "value": 1.303190528304888,
            "unit": "iter/sec",
            "range": "stddev: 0.01724888518946014",
            "extra": "mean: 767.3475046666738 msec\nrounds: 3"
          }
        ]
      }
    ]
  }
}